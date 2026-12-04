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

// Absent ou illisible (base ancienne, erreur reseau) : la config reste telle
// quelle, avec ses valeurs par defaut.
export function appliquerContenus(config, contenus, aujourdHui = dateDuJour()) {
  if (!objet(contenus)) return config;
  return {
    ...config,
    annonce: capaciteActive(config, "annonce") ? annonceAffichee(contenus, aujourdHui) : null,
    boutons: capaciteActive(config, "actions") ? boutonsAffiches(contenus) : [],
  };
}
