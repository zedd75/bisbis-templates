// DESIGN « MORDS » (offre Essentiel) : un comptoir de street-food qui crie
// son nom. Une page, fond noir de plaque de cuisson, une seule couleur vive
// en aplats, un nom géant qui remplit la largeur.
//
// Mêmes données que le modèle Essentiel (carte, infos, images, textes), plus
// le bandeau photo de la carte, l'annonce et les boutons d'action pilotés
// depuis le back-office. Rien de modifiable par le restaurateur n'est écrit
// en dur ici : tout vient de `config`.
import { useLayoutEffect, useRef } from "react";
import useImageChargee from "../hooks/useImageChargee.js";
import { fondCss } from "../utils/chargementImage.js";
import CarteGoogle from "../components/shared/CarteGoogle.jsx";
import "../styles/mords.css";

function IconeTelephone() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2z" />
    </svg>
  );
}

function Etoile() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12 1l2.6 8.4H23l-6.8 5 2.6 8.4L12 17.7l-6.8 5.1 2.6-8.4-6.8-5h8.4z" />
    </svg>
  );
}

const telDe = (config) => (config.infos?.telephone || "").replace(/\s/g, "");

// Le nom remplit toute la largeur, quelle que soit sa longueur (« Mords » ou
// « Chez Fatou Burger ») et la police réellement chargée : on mesure à une
// taille de référence, puis on met à l'échelle, plafonné à 70 % de la
// hauteur de l'écran.
function useTitreAjuste(ref, texte) {
  useLayoutEffect(() => {
    const titre = ref.current;
    if (!titre) return undefined;
    const ajuster = () => {
      // Largeur UTILE du conteneur : clientWidth compte aussi ses marges
      // intérieures, ce qui faisait dépasser la dernière lettre.
      const parent = titre.parentElement;
      const style = parent ? getComputedStyle(parent) : null;
      const largeur = parent
        ? parent.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
        : 0;
      titre.style.fontSize = "100px";
      const mesure = titre.getBoundingClientRect().width;
      if (!largeur || !mesure) return;
      titre.style.fontSize = `${Math.min((largeur / mesure) * 100 * 0.98, window.innerHeight * 0.7)}px`;
    };
    ajuster();
    document.fonts?.ready?.then(ajuster);
    window.addEventListener("resize", ajuster);
    return () => window.removeEventListener("resize", ajuster);
  }, [ref, texte]);
}

function Annonce({ annonce }) {
  if (!annonce) return null;
  return (
    <div className="mords-annonce" role="status">
      {annonce.lien ? (
        <a href={annonce.lien} target="_blank" rel="noreferrer">{annonce.texte}</a>
      ) : (
        annonce.texte
      )}
    </div>
  );
}

function Entete({ config }) {
  const tel = telDe(config);
  return (
    <header className="mords-entete">
      <a href="#accueil" className="mords-entete__nom">
        {config.logo ? <img src={config.logo} alt={config.nom} /> : config.nom}
      </a>
      <nav aria-label="Navigation principale">
        {config.sections?.menu !== false && <a href="#carte">La carte</a>}
        <a href="#infos">Nous trouver</a>
      </nav>
      {tel && (
        <a href={`tel:${tel}`} className="mords-bouton mords-bouton--plein">
          <IconeTelephone />
          Appeler
        </a>
      )}
    </header>
  );
}

function Accueil({ config }) {
  const titre = useRef(null);
  const photo = useImageChargee(config.hero?.image);
  useTitreAjuste(titre, config.hero?.titre);
  const tel = telDe(config);
  // Les boutons « Commander » et « Livraison » montent dans l'accueil : ce
  // sont les actions d'un restaurant qui vend à emporter.
  const commande = (config.boutons || []).filter((b) => b.id === "commander" || b.id === "livraison");

  return (
    <section id="accueil" className="mords-accueil" aria-label="Accueil">
      <div
        className="mords-accueil__photo"
        data-charge={photo ? "oui" : "non"}
        style={{ backgroundImage: fondCss(photo), backgroundPosition: config.hero?.cadrage || undefined }}
        aria-hidden="true"
      />
      <div className="mords-accueil__contenu">
        <h1 ref={titre} className="mords-accueil__titre">{config.hero?.titre || config.nom}</h1>
        <div className="mords-accueil__bas">
          {config.hero?.sousTitre && <p className="mords-accueil__accroche">{config.hero.sousTitre}</p>}
          <div className="mords-accueil__actions">
            {commande.map((b) => (
              <a key={b.id} href={b.url} target="_blank" rel="noreferrer" className="mords-bouton mords-bouton--plein">
                {b.libelle}
              </a>
            ))}
            {config.sections?.menu !== false && (
              <a href="#carte" className={`mords-bouton ${commande.length ? "mords-bouton--contour" : "mords-bouton--plein"}`}>
                Voir la carte
              </a>
            )}
            {tel && (
              <a href={`tel:${tel}`} className="mords-bouton mords-bouton--contour">Appeler</a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// Bandeau défilant construit avec les noms des catégories de la carte : il
// suit le back-office. Décoratif (les mêmes noms sont dans les onglets de la
// carte), donc masqué aux lecteurs d'écran ; arrêté si le visiteur demande
// moins d'animations.
function Defilant({ categories }) {
  const noms = categories.map((c) => c.nom).filter(Boolean);
  if (noms.length === 0) return null;
  const suite = (
    <span>
      {noms.map((nom) => (
        <span key={nom} className="mords-defilant__mot">{nom} <Etoile /></span>
      ))}
    </span>
  );
  return (
    <div className="mords-defilant" aria-hidden="true">
      <div className="mords-defilant__piste">{suite}{suite}</div>
    </div>
  );
}

function APropos({ config }) {
  const photo = useImageChargee(config.apropos?.image);
  return (
    <section className="mords-apropos" aria-labelledby="mords-titre-apropos">
      <div
        className="mords-apropos__photo"
        data-charge={photo ? "oui" : "non"}
        style={{ backgroundImage: fondCss(photo), backgroundPosition: config.apropos?.cadrage || undefined }}
        aria-hidden="true"
      />
      <div>
        <h2 id="mords-titre-apropos">{config.apropos?.titre}</h2>
        <p>{config.apropos?.texte}</p>
      </div>
    </section>
  );
}

function Bandeau({ image, cadrage }) {
  const photo = useImageChargee(image);
  if (!image) return null;
  return (
    <div
      className="mords-bandeau"
      data-charge={photo ? "oui" : "non"}
      style={{ backgroundImage: fondCss(photo), backgroundPosition: cadrage || undefined }}
      aria-hidden="true"
    />
  );
}

const ancre = (i) => `mords-cat-${i}`;

function Carte({ config }) {
  const categories = config.menu?.categories || [];
  return (
    <section id="carte" className="mords-carte" aria-labelledby="mords-titre-carte">
      <div className="mords-carte__tete">
        <h2 id="mords-titre-carte">{config.menu?.titre || "La carte"}</h2>
        {categories.length > 1 && (
          <nav className="mords-onglets" aria-label="Catégories de la carte">
            {categories.map((c, i) => <a key={c.nom} href={`#${ancre(i)}`}>{c.nom}</a>)}
          </nav>
        )}
      </div>
      {categories.length === 0 && <p>La carte sera bientôt disponible.</p>}
      <div className="mords-categories">
        {categories.map((c, i) => (
          <FragmentCategorie key={c.nom} categorie={c} index={i} bandeau={i === 1 ? config.bandeau : null} />
        ))}
      </div>
    </section>
  );
}

// Le bandeau photo se glisse après la 2e catégorie, sur toute la largeur.
function FragmentCategorie({ categorie, index, bandeau }) {
  return (
    <>
      <div className="mords-categorie" id={ancre(index)}>
        <h3>{categorie.nom}</h3>
        <ul>
          {(categorie.plats || []).filter((p) => p.nom).map((p) => (
            <li key={p.nom} className="mords-plat">
              <div className="mords-plat__tete">
                <span className="mords-plat__nom">{p.nom}</span>
                {p.prix && <span className="mords-plat__prix">{p.prix}</span>}
              </div>
              {p.desc && <p className="mords-plat__desc">{p.desc}</p>}
            </li>
          ))}
        </ul>
      </div>
      {bandeau?.image && <Bandeau image={bandeau.image} cadrage={bandeau.cadrage} />}
    </>
  );
}

function NousTrouver({ config }) {
  const { infos = {} } = config;
  const tel = telDe(config);
  return (
    <section id="infos" className="mords-infos" aria-labelledby="mords-titre-infos">
      <h2 id="mords-titre-infos">Nous trouver</h2>
      <div>
        {(infos.horaires || []).length > 0 && (
          <>
            <h3>Horaires</h3>
            <ul className="mords-horaires">
              {infos.horaires.map((h) => (
                <li key={h.jour}><span>{h.jour}</span><span>{h.heures}</span></li>
              ))}
            </ul>
          </>
        )}
        <h3>Adresse</h3>
        <div className="mords-coordonnees">
          {infos.adresse && <p>{infos.adresse}</p>}
          {tel && <p><a href={`tel:${tel}`}>{infos.telephone}</a></p>}
          {infos.email && <p><a href={`mailto:${infos.email}`}>{infos.email}</a></p>}
        </div>
        {tel && <a href={`tel:${tel}`} className="mords-bouton mords-bouton--inverse">Appeler pour commander</a>}
      </div>
      <CarteGoogle embedUrl={infos.googleMapsEmbed} adresse={infos.adresse} classe="mords-plan" />
    </section>
  );
}

function Pied({ config }) {
  const annee = new Date().getFullYear();
  // Les autres boutons d'action (bons cadeaux, boutique, recrutement)
  // vivent ici, avec les réseaux.
  const autres = (config.boutons || []).filter((b) => b.id !== "commander" && b.id !== "livraison");
  return (
    <footer className="mords-pied">
      <span className="mords-pied__nom">{config.nom}</span>
      <div className="mords-pied__liens">
        {autres.map((b) => <a key={b.id} href={b.url} target="_blank" rel="noreferrer">{b.libelle}</a>)}
        {config.reseaux?.instagram && <a href={config.reseaux.instagram} target="_blank" rel="noreferrer">Instagram</a>}
        {config.reseaux?.facebook && <a href={config.reseaux.facebook} target="_blank" rel="noreferrer">Facebook</a>}
        {/* Obligation légale : accessibles depuis chaque page du site. */}
        <a href="/mentions-legales">Mentions légales</a>
        <a href="/confidentialite">Confidentialité</a>
      </div>
      <p className="mords-pied__legal">© {annee} {config.nom}. Tous droits réservés</p>
    </footer>
  );
}

export default function MordsTemplate({ config }) {
  const categories = config.sections?.menu !== false ? config.menu?.categories || [] : [];
  return (
    <div className="mords">
      <Annonce annonce={config.annonce} />
      <Entete config={config} />
      <main>
        <Accueil config={config} />
        <Defilant categories={categories} />
        {config.sections?.apropos !== false && <APropos config={config} />}
        {config.sections?.menu !== false && <Carte config={config} />}
        <NousTrouver config={config} />
      </main>
      <Pied config={config} />
    </div>
  );
}
