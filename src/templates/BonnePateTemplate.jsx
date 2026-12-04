// DESIGN « CARTON À PIZZA » (offre Essentiel) : une pizzeria de quartier
// racontée comme son carton imprimé en deux encres. Une page : aplat de
// couleur, nom géant qui « lève » comme une pâte, la pizza qui arrive de la
// pelle puis tourne au défilement, cerclée d'un anneau de texte.
//
// Mêmes données que le modèle Essentiel (carte, infos, images, textes), plus
// le bandeau photo de la carte, l'annonce et les boutons d'action pilotés
// depuis le back-office. Rien de modifiable par le restaurateur n'est écrit
// en dur ici : tout vient de `config`.
import { useEffect, useRef } from "react";
import useImageChargee from "../hooks/useImageChargee.js";
import { fondCss } from "../utils/chargementImage.js";
import { servicesHoraires } from "../utils/horaires.js";
import CarteGoogle from "../components/shared/CarteGoogle.jsx";
import "../styles/bonne-pate.css";

const telDe = (config) => (config.infos?.telephone || "").replace(/\s/g, "");
const estCommande = (b) => b.id === "commander" || b.id === "livraison";
const moinsDAnimations = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function IconeLivraison() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M3 7h11v8H3zM14 10h4l3 3v2h-7" />
      <circle cx="7" cy="17" r="2" />
      <circle cx="17" cy="17" r="2" />
    </svg>
  );
}

function Pastille() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="6" fill="currentColor" />
    </svg>
  );
}

function Feuille() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M5 19C5 10 11 4 20 4c0 9-6 15-15 15z" fill="currentColor" />
      <path d="M5 19l9-9" stroke="var(--bp-cobalt)" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

// L'annonce du back-office défile en haut de la page. Le texte est doublé
// pour une boucle sans à-coup : seule la première copie est lue par les
// lecteurs d'écran. Avec « moins d'animations », elle reste fixe.
function Annonce({ annonce }) {
  if (!annonce?.texte) return null;
  const contenu = annonce.lien
    ? <a href={annonce.lien} target="_blank" rel="noreferrer">{annonce.texte}</a>
    : annonce.texte;
  const tour = (cache) => (
    <span aria-hidden={cache || undefined}>
      {[0, 1, 2].map((i) => <span key={i} className="bp-annonce__morceau">{i === 0 && !cache ? contenu : annonce.texte}<Pastille /></span>)}
    </span>
  );
  return (
    <div className="bp-annonce" role="status">
      <div className="bp-annonce__piste">{tour(false)}{tour(true)}</div>
    </div>
  );
}

function Entete({ config }) {
  const tel = telDe(config);
  const commande = (config.boutons || []).find(estCommande);
  return (
    <header className="bp-entete">
      <a href="#accueil" className="bp-entete__nom">
        {config.logo ? <img src={config.logo} alt={config.nom} /> : config.nom}
      </a>
      <nav aria-label="Navigation principale">
        {config.sections?.apropos !== false && <a href="#maison">La maison</a>}
        {config.sections?.menu !== false && <a href="#carte">La carte</a>}
        <a href="#infos">Infos</a>
      </nav>
      {commande ? (
        <a href={commande.url} target="_blank" rel="noreferrer" className="bp-bouton bp-bouton--plein">{commande.libelle}</a>
      ) : tel ? (
        <a href={`tel:${tel}`} className="bp-bouton bp-bouton--plein">Appeler</a>
      ) : null}
    </header>
  );
}

// Le nom sur deux lignes au plus : le premier mot, puis le reste. La taille
// suit la ligne la plus longue (bonne-pate.css, --bp-lettres) pour qu'un
// nom plus long qu'« Bonne Pâte » tienne aussi dans sa colonne.
function lignesDuTitre(titre) {
  const mots = String(titre || "").trim().split(/\s+/).filter(Boolean);
  if (mots.length <= 1) return mots;
  return [mots[0], mots.slice(1).join(" ")];
}

// La pizza arrive de la pelle (CSS), puis tourne avec le défilement comme
// on la tourne dans le four ; l'anneau de texte tourne dans l'autre sens.
// Rien ne tourne avec « moins d'animations », ni hors de l'écran.
function useRotationAuDefilement(four, pizza, anneau) {
  useEffect(() => {
    if (moinsDAnimations() || !four.current) return undefined;
    let visible = true;
    let attente = false;
    const tourner = () => {
      attente = false;
      if (!visible) return;
      const y = window.scrollY;
      if (pizza.current) pizza.current.style.rotate = `${y * 0.12}deg`;
      if (anneau.current) anneau.current.style.rotate = `${-y * 0.06}deg`;
    };
    const auDefilement = () => {
      if (!attente) { attente = true; requestAnimationFrame(tourner); }
    };
    const obs = new IntersectionObserver((e) => { visible = e[0].isIntersecting; });
    obs.observe(four.current);
    window.addEventListener("scroll", auDefilement, { passive: true });
    return () => { obs.disconnect(); window.removeEventListener("scroll", auDefilement); };
  }, [four, pizza, anneau]);
}

function Accueil({ config }) {
  const four = useRef(null);
  const pizza = useRef(null);
  const anneau = useRef(null);
  const photo = useImageChargee(config.hero?.image);
  useRotationAuDefilement(four, pizza, anneau);
  const lignes = lignesDuTitre(config.hero?.titre || config.nom);
  const lettres = Math.max(5, ...lignes.map((l) => l.length));
  const tel = telDe(config);
  const commande = (config.boutons || []).filter(estCommande);

  return (
    <section id="accueil" className="bp-accueil" aria-label="Accueil">
      <div className="bp-accueil__texte">
        <h1 style={{ "--bp-lettres": lettres }}>
          {lignes.map((l, i) => <span key={i}>{l}</span>)}
        </h1>
        {config.hero?.sousTitre && <p className="bp-accueil__accroche">{config.hero.sousTitre}</p>}
        <div className="bp-actions">
          {commande.map((b, i) => (
            <a key={b.id} href={b.url} target="_blank" rel="noreferrer" className={`bp-bouton ${i === 0 ? "bp-bouton--plein" : "bp-bouton--contour"}`}>
              {i === 0 && <IconeLivraison />}
              {b.libelle}
            </a>
          ))}
          {config.sections?.menu !== false && (
            <a href="#carte" className={`bp-bouton ${commande.length ? "bp-bouton--contour" : "bp-bouton--plein"}`}>Voir la carte</a>
          )}
          {!commande.length && tel && <a href={`tel:${tel}`} className="bp-bouton bp-bouton--contour">Appeler</a>}
        </div>
      </div>
      <div className="bp-four" ref={four} aria-hidden="true">
        {config.anneau && (
          <svg className="bp-four__anneau" viewBox="0 0 400 400" ref={anneau}>
            <defs><path id="bp-cercle" d="M200,200 m-182,0 a182,182 0 1,1 364,0 a182,182 0 1,1 -364,0" /></defs>
            <text><textPath href="#bp-cercle" textLength="1135" lengthAdjust="spacing">{config.anneau}</textPath></text>
          </svg>
        )}
        <div className="bp-four__pelle">
          <div
            className="bp-four__pizza"
            ref={pizza}
            data-charge={photo ? "oui" : "non"}
            style={{ backgroundImage: fondCss(photo), backgroundPosition: config.hero?.cadrage || undefined }}
          />
        </div>
      </div>
    </section>
  );
}

function Maison({ config }) {
  const photo = useImageChargee(config.apropos?.image);
  const chiffres = config.chiffres || [];
  return (
    <section id="maison" className="bp-section bp-maison" aria-labelledby="bp-t-maison">
      <div
        className="bp-maison__photo"
        data-charge={photo ? "oui" : "non"}
        style={{ backgroundImage: fondCss(photo), backgroundPosition: config.apropos?.cadrage || undefined }}
        aria-hidden="true"
      />
      <div>
        <h2 id="bp-t-maison">{config.apropos?.titre}</h2>
        {config.apropos?.texte && <p>{config.apropos.texte}</p>}
        {chiffres.length > 0 && (
          <ul className="bp-chiffres">
            {chiffres.map((c) => <li key={c.valeur}><strong>{c.valeur}</strong><span>{c.legende}</span></li>)}
          </ul>
        )}
      </div>
    </section>
  );
}

// Bandeau penché : les noms des plats des deux premières catégories
// défilent, une feuille de basilic entre chacun. Il suit la carte du
// back-office. Décoratif (les mêmes noms sont dans la carte), donc masqué
// aux lecteurs d'écran ; fixe avec « moins d'animations ».
function Defilant({ categories }) {
  const noms = categories.slice(0, 2).flatMap((c) => (c.plats || []).map((p) => p.nom)).filter(Boolean).slice(0, 8);
  if (noms.length === 0) return null;
  const suite = (cache) => (
    <span className={cache ? "bp-defilant__copie" : undefined}>
      {noms.map((nom) => <span key={nom} className="bp-defilant__mot">{nom}<Feuille /></span>)}
    </span>
  );
  return (
    <div className="bp-defilant" aria-hidden="true">
      <div className="bp-defilant__piste">{suite(false)}{suite(true)}</div>
    </div>
  );
}

function Bandeau({ bandeau }) {
  const photo = useImageChargee(bandeau?.image);
  if (!bandeau?.image) return null;
  return (
    <div
      className="bp-carte__bandeau"
      data-charge={photo ? "oui" : "non"}
      style={{ backgroundImage: fondCss(photo), backgroundPosition: bandeau.cadrage || undefined }}
      aria-hidden="true"
    />
  );
}

function Carte({ config }) {
  const categories = config.menu?.categories || [];
  return (
    <section id="carte" className="bp-section bp-carte" aria-labelledby="bp-t-carte">
      <Bandeau bandeau={config.bandeau} />
      <h2 id="bp-t-carte">{config.menu?.titre || "La carte"}</h2>
      {categories.length === 0 && <p>La carte sera bientôt disponible.</p>}
      <div className="bp-carte__colonnes">
        {categories.map((c) => (
          <div key={c.nom} className="bp-categorie">
            <h3>{c.nom}</h3>
            <ul>
              {(c.plats || []).filter((p) => p.nom).map((p) => (
                <li key={p.nom} className="bp-plat">
                  <span className="bp-plat__nom">{p.nom}</span>
                  {p.prix && <span className="bp-plat__prix">{p.prix}</span>}
                  {p.desc && <p className="bp-plat__desc">{p.desc}</p>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Infos({ config }) {
  const { infos = {} } = config;
  const tel = telDe(config);
  const commande = (config.boutons || []).filter(estCommande);
  return (
    <section id="infos" className="bp-section bp-infos" aria-labelledby="bp-t-infos">
      <div>
        <h2 id="bp-t-infos">Passez nous voir</h2>
        {(infos.adresse || tel || infos.email) && <h3>Adresse</h3>}
        {infos.adresse && <p>{infos.adresse}</p>}
        {tel && <p><a href={`tel:${tel}`}>{infos.telephone}</a></p>}
        {infos.email && <p><a href={`mailto:${infos.email}`}>{infos.email}</a></p>}
        {(infos.horaires || []).length > 0 && (
          <>
            <h3>Horaires</h3>
            <ul className="bp-horaires">
              {infos.horaires.map((h) => {
                const services = servicesHoraires(h.heures);
                return (
                  <li key={h.jour}>
                    <span>{h.jour}</span>
                    <span className="bp-services">
                      {services.length ? services.map((s, i) => <span key={i}>{s}</span>) : h.heures}
                    </span>
                  </li>
                );
              })}
            </ul>
          </>
        )}
        <div className="bp-actions">
          {commande.map((b, i) => (
            <a key={b.id} href={b.url} target="_blank" rel="noreferrer" className={`bp-bouton ${i === 0 ? "bp-bouton--plein" : "bp-bouton--contour"}`}>{b.libelle}</a>
          ))}
          {tel && (
            <a href={`tel:${tel}`} className={`bp-bouton ${commande.length ? "bp-bouton--contour" : "bp-bouton--plein"}`}>
              {commande.length ? "À emporter : appeler" : "Appeler"}
            </a>
          )}
        </div>
      </div>
      <CarteGoogle embedUrl={infos.googleMapsEmbed} adresse={infos.adresse} classe="bp-plan" />
    </section>
  );
}

function Pied({ config }) {
  const annee = new Date().getFullYear();
  // Les autres boutons d'action (bons cadeaux, boutique, recrutement)
  // vivent ici, avec les réseaux.
  const autres = (config.boutons || []).filter((b) => !estCommande(b));
  return (
    <footer className="bp-pied">
      <span className="bp-pied__nom">{config.nom}</span>
      <div className="bp-pied__liens">
        {autres.map((b) => <a key={b.id} href={b.url} target="_blank" rel="noreferrer">{b.libelle}</a>)}
        {config.reseaux?.instagram && <a href={config.reseaux.instagram} target="_blank" rel="noreferrer">Instagram</a>}
        {config.reseaux?.facebook && <a href={config.reseaux.facebook} target="_blank" rel="noreferrer">Facebook</a>}
        {/* Obligation légale : accessibles depuis chaque page du site. */}
        <a href="/mentions-legales">Mentions légales</a>
        <a href="/confidentialite">Confidentialité</a>
      </div>
      <p className="bp-pied__legal">© {annee} {config.nom}. Tous droits réservés</p>
    </footer>
  );
}

export default function BonnePateTemplate({ config }) {
  const categories = config.sections?.menu !== false ? config.menu?.categories || [] : [];
  return (
    <div className="bonne">
      <Annonce annonce={config.annonce} />
      <Entete config={config} />
      <main>
        <Accueil config={config} />
        {config.sections?.apropos !== false && <Maison config={config} />}
        <Defilant categories={categories} />
        {config.sections?.menu !== false && <Carte config={config} />}
        <Infos config={config} />
      </main>
      <Pied config={config} />
    </div>
  );
}
