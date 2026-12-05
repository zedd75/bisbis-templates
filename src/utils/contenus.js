// BLOCS PILOTES DEPUIS LE BACK-OFFICE — annonce et boutons d'action.
//
// Le back-office range ces blocs dans `restaurants.contenus`, une cle par
// bloc. Le site les relit et n'affiche QUE ce qui est sur :
//   - une annonce perimee (date de fin depassee) disparait toute seule ;
//   - un lien qui n'est pas une adresse web complete (http/https) n'est
//     jamais affiche, quel que soit ce qui est enregistre ;
//   - une fonctionnalite coupee par l'administrateur masque son bloc.
//
// Logique pure : la date du jour est passee en parametre, pour les tests.
import { urlReservation as lienSur } from "./reservation.js";
import { capaciteActive } from "./capacites.js";

const MAX_ANNONCE = 160;

// L'ordre des boutons est celui de la page, pas celui de la saisie.
const BOUTONS = [
  { id: "commander", libelle: "Commander" },
  { id: "livraison", libelle: "Livraison" },
  { id: "cadeaux", libelle: "Bons cadeaux" },
  { id: "boutique", libelle: "Boutique" },
  { id: "recrutement", libelle: "Recrutement" },
];

const objet = (v) => Boolean(v) && typeof v === "object" && !Array.isArray(v);

// Date locale du visiteur, AAAA-MM-JJ : une annonce « jusqu'au 25 » reste
// visible toute la journee du 25, a l'heure du restaurant.
export function dateDuJour(maintenant = new Date()) {
  const deux = (n) => String(n).padStart(2, "0");
  return `${maintenant.getFullYear()}-${deux(maintenant.getMonth() + 1)}-${deux(maintenant.getDate())}`;
}

export function annonceAffichee(contenus, aujourdHui) {
  const a = objet(contenus) && objet(contenus.annonce) ? contenus.annonce : null;
  const texte = typeof a?.texte === "string" ? a.texte.trim().slice(0, MAX_ANNONCE) : "";
  if (!texte) return null;
  // Une date illisible ne cache rien : mieux vaut une annonce de trop qu'une
  // fermeture exceptionnelle invisible.
  if (typeof a.fin === "string" && /^\d{4}-\d{2}-\d{2}$/.test(a.fin) && aujourdHui > a.fin) return null;
  return { texte, lien: lienSur(a.lien) };
}

export function boutonsAffiches(contenus) {
  const liens = objet(contenus) && objet(contenus.actions) ? contenus.actions : {};
  return BOUTONS
    .map((b) => ({ ...b, url: lienSur(liens[b.id]) }))
    .filter((b) => b.url);
}

// --- Blocs du design Prestige (privatisation, questions, presse, cave) ----
// Des emplacements numerotes : on ne garde que ceux qui sont complets.
const texte = (v, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const bloc = (contenus, cle) => (objet(contenus) && objet(contenus[cle]) ? contenus[cle] : null);
const numeros = (n) => Array.from({ length: n }, (_, i) => i + 1);

export function privatisationAffichee(contenus) {
  const p = bloc(contenus, "privatisation");
  if (!p) return null;
  const salons = numeros(2)
    .map((i) => ({ nom: texte(p[`salon${i}nom`], 60), capacite: texte(p[`salon${i}capacite`], 60), texte: texte(p[`salon${i}texte`], 400) }))
    .filter((s) => s.nom);
  const email = texte(p.email, 120);
  return { intro: texte(p.intro, 300), salons, email: EMAIL.test(email) ? email : "" };
}

export function faqAffichee(contenus) {
  const f = bloc(contenus, "faq") || {};
  return numeros(6)
    .map((i) => ({ question: texte(f[`question${i}`], 140), reponse: texte(f[`reponse${i}`]) }))
    .filter((q) => q.question && q.reponse);
}

export function presseAffichee(contenus) {
  const p = bloc(contenus, "presse") || {};
  return numeros(3)
    .map((i) => ({ citation: texte(p[`citation${i}`], 220), source: texte(p[`source${i}`], 60) }))
    .filter((c) => c.citation);
}

export function cuveesAffichees(contenus) {
  const c = bloc(contenus, "cave") || {};
  return numeros(3)
    .map((i) => ({
      millesime: texte(c[`cuvee${i}millesime`], 12), nom: texte(c[`cuvee${i}nom`], 60),
      region: texte(c[`cuvee${i}region`], 60), prix: texte(c[`cuvee${i}prix`], 40),
    }))
    .filter((v) => v.nom);
}

// Absent ou illisible (base ancienne, erreur reseau) : la config reste telle
// quelle, avec ses valeurs par defaut. `undefined` = lecture encore en route :
// on le signale, pour qu'une page qui depend des blocs attende au lieu de
// conclure trop tot qu'ils n'existent pas.
export function appliquerContenus(config, contenus, aujourdHui = dateDuJour()) {
  if (contenus === undefined) return { ...config, contenusEnAttente: true };
  if (!objet(contenus)) return config;
  return {
    ...config,
    annonce: capaciteActive(config, "annonce") ? annonceAffichee(contenus, aujourdHui) : null,
    boutons: capaciteActive(config, "actions") ? boutonsAffiches(contenus) : [],
    privatisation: capaciteActive(config, "privatisation") ? privatisationAffichee(contenus) : null,
    faq: capaciteActive(config, "faq") ? faqAffichee(contenus) : [],
    presse: capaciteActive(config, "presse") ? presseAffichee(contenus) : [],
    cuvees: capaciteActive(config, "cave") ? cuveesAffichees(contenus) : [],
  };
}

// Page Privatiser (design Prestige) : elle n'existe que si l'admin laisse la
// fonctionnalite et que le restaurant a decrit au moins un espace. Ouverte par
// un lien direct, elle s'affiche AVANT l'arrivee des blocs : elle attend
// alors, sinon le visiteur serait renvoye a l'accueil a tort.
export function pagePrivatiser(config) {
  if (!capaciteActive(config, "privatisation")) return "renvoyer";
  if (config?.privatisation) return "afficher";
  return config?.contenusEnAttente ? "attendre" : "renvoyer";
}
