// DESIGN « RELAIS ROUTIER » (offre Signature) : le comptoir d'un relais de
// la route des vacances. Une matière plein écran (marbre), des capitales à
// empattements, le rouge des bornes kilométriques ; les horaires et
// l'annonce au premier plan de l'accueil ; la carte présentée comme une
// feuille posée sur la matière.
//
// Mêmes données que le modèle Signature (carte à onglets et formules,
// galerie par sections, avis, infos, réservation, thème clair / sombre),
// plus le fond en matière, l'annonce et les boutons d'action pilotés depuis
// le back-office. Rien de modifiable par le restaurateur n'est écrit en dur.
import { useState } from "react";
import useImageChargee from "../hooks/useImageChargee.js";
import { fondCss } from "../utils/chargementImage.js";
import { lienReservation } from "../utils/reservation.js";
import { modeOppose } from "../utils/theme.js";
import { servicesHoraires } from "../utils/horaires.js";
import CarteGoogle from "../components/shared/CarteGoogle.jsx";
import "../styles/routier.css";

const telDe = (config) => (config.infos?.telephone || "").replace(/\s/g, "");

function IconeLune() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

function IconeSoleil() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2v2.5M12 19.5V22M4.2 4.2 6 6M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8 6 18M18 6l1.8-1.8" />
    </svg>
  );
}

function Etoiles({ note }) {
  const n = Math.max(0, Math.min(5, Math.round(Number(note) || 0)));
  return (
    <span className="relais-etoiles" role="img" aria-label={`${n} sur 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={i <= n ? "plein" : ""}>
          <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z" />
        </svg>
      ))}
    </span>
  );
}

// Le motif du design : une borne kilométrique dessinée, sans image. Ses
// deux inscriptions viennent de la config (« N7 » et « 0 » pour la démo).
function Borne({ borne }) {
  if (!borne?.haut) return null;
  return (
    <span className="relais-borne" aria-hidden="true">
      <span>{borne.haut}</span>
      <span>{borne.bas}</span>
    </span>
  );
}

// Une ligne d'horaires : le jour à gauche, ses services à droite, chacun
// d'un bloc. Sur un écran étroit, les services se rangent l'un sous
// l'autre au lieu de se couper au milieu d'un horaire (routier.css).
function LigneHoraire({ h }) {
  const services = servicesHoraires(h.heures);
  return (
    <li>
      <span>{h.jour}</span>
      <span className="relais-services">
        {services.length > 0 ? services.map((s, i) => <span key={i}>{s}</span>) : h.heures}
      </span>
    </li>
  );
}

// La matière plein écran (marbre) : posée sous l'accueil et sous la carte.
function Matiere({ fond }) {
  const photo = useImageChargee(fond?.image);
  return (
    <div
      className="relais-matiere"
      data-charge={photo ? "oui" : "non"}
      style={{ backgroundImage: fondCss(photo), backgroundPosition: fond?.cadrage || undefined }}
      aria-hidden="true"
    />
  );
}

function Entete({ config, mode, onChangerTheme, reservation }) {
  const aGalerie = config.sections?.galerie !== false && (config.galerieSections || []).length > 0;
  const aAvis = config.sections?.avis !== false && (config.avis?.items || []).length > 0;
  const vise = modeOppose(mode);
  return (
    <header className="relais-entete">
      <a href="#accueil" className="relais-entete__nom">
        {config.logo ? <img src={config.logo} alt={config.nom} /> : config.nom}
      </a>
      <nav aria-label="Navigation principale">
        {config.sections?.apropos !== false && <a href="#maison">La maison</a>}
        {aGalerie && <a href="#galerie">Galerie</a>}
        {config.sections?.menu !== false && <a href="#carte">La carte</a>}
        {aAvis && <a href="#avis">Avis</a>}
        <a href="#infos">Infos</a>
      </nav>
      {config.sections?.theme && (
        <button
          type="button"
          className="relais-bascule"
          onClick={() => onChangerTheme(vise)}
          aria-label={vise === "sombre" ? "Passer en mode sombre" : "Passer en mode clair"}
        >
          {vise === "sombre" ? <IconeLune /> : <IconeSoleil />}
        </button>
      )}
      {reservation && (
        <a href={reservation} target="_blank" rel="noreferrer" className="relais-bouton relais-bouton--plein">Réserver</a>
      )}
    </header>
  );
}

function Accueil({ config, reservation }) {
  const horaires = config.infos?.horaires || [];
  const commande = (config.boutons || []).filter((b) => b.id === "commander" || b.id === "livraison");
  return (
    <section id="accueil" className="relais-accueil" aria-label="Accueil">
      <Matiere fond={config.fond} />
      <div className="relais-panneau">
        <p className="relais-panneau__bienvenue">Bienvenue au</p>
        <h1>{config.hero?.titre || config.nom}</h1>
        {config.hero?.sousTitre && <p className="relais-panneau__accroche">{config.hero.sousTitre}</p>}
        {config.annonce && (
          <p className="relais-annonce" role="status">
            {config.annonce.lien
              ? <a href={config.annonce.lien} target="_blank" rel="noreferrer">{config.annonce.texte}</a>
              : config.annonce.texte}
          </p>
        )}
        {horaires.length > 0 && (
          <div className="relais-horaires-accueil">
            <h2>Horaires</h2>
            <ul>
              {horaires.map((h) => <LigneHoraire key={h.jour} h={h} />)}
            </ul>
          </div>
        )}
        <div className="relais-actions">
          {reservation && (
            <a href={reservation} target="_blank" rel="noreferrer" className="relais-bouton relais-bouton--plein">Réserver une table</a>
          )}
          {commande.map((b) => (
            <a key={b.id} href={b.url} target="_blank" rel="noreferrer" className="relais-bouton relais-bouton--plein">{b.libelle}</a>
          ))}
          {config.sections?.menu !== false && (
            <a href="#carte" className="relais-bouton relais-bouton--contour">Voir la carte</a>
          )}
        </div>
      </div>
    </section>
  );
}

function Maison({ config }) {
  const photo = useImageChargee(config.apropos?.image);
  return (
    <section id="maison" className="relais-section relais-maison" aria-labelledby="relais-t-maison">
      <div
        className="relais-maison__photo"
        data-charge={photo ? "oui" : "non"}
        style={{ backgroundImage: fondCss(photo), backgroundPosition: config.apropos?.cadrage || undefined }}
        aria-hidden="true"
      />
      <div className="relais-maison__texte">
        <h2 className="relais-titre" id="relais-t-maison">{config.apropos?.titre}</h2>
        <p>{config.apropos?.texte}</p>
        {config.borne?.haut && (
          <div className="relais-maison__signature">
            <Borne borne={config.borne} />
            {config.borne.legende}
          </div>
        )}
      </div>
    </section>
  );
}

function Galerie({ config }) {
  const sections = config.galerieSections || [];
  const [filtre, setFiltre] = useState(null);
  if (config.sections?.galerie === false || sections.length === 0) return null;
  const photos = sections
    .filter((s) => !filtre || s.id === filtre)
    .flatMap((s) => s.photos.map((p) => ({ ...p, section: s.nom })));
  return (
    <section id="galerie" className="relais-section" aria-labelledby="relais-t-galerie">
      <h2 className="relais-titre" id="relais-t-galerie">{config.galerie?.titre || "Galerie"}</h2>
      {sections.length > 1 && (
        <div className="relais-filtres" role="group" aria-label="Sections de la galerie">
          <button type="button" aria-pressed={!filtre} onClick={() => setFiltre(null)}>Tout</button>
          {sections.map((s) => (
            <button key={s.id} type="button" aria-pressed={filtre === s.id} onClick={() => setFiltre(s.id)}>{s.nom}</button>
          ))}
        </div>
      )}
      <ul className="relais-galerie">
        {photos.map((p) => (
          <li key={p.url}>
            <img src={p.url} alt={p.texte || p.section} loading="lazy" />
            {p.texte && <span>{p.texte}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Carte({ config }) {
  const menus = config.menus || {};
  const onglets = menus.onglets || [];
  const [actif, setActif] = useState(onglets[0]?.id);
  const onglet = onglets.find((o) => o.id === actif) || onglets[0];
  const formules = menus.formules?.items || [];
  return (
    <section id="carte" className="relais-section relais-carte" aria-labelledby="relais-t-carte">
      <Matiere fond={config.fond} />
      <div className="relais-feuille">
        <h2 className="relais-titre relais-titre--centre" id="relais-t-carte">{menus.titre || "La carte"}</h2>
        {onglets.length > 1 && (
          <div className="relais-onglets" role="tablist" aria-label="Menus">
            {onglets.map((o) => (
              <button key={o.id} type="button" role="tab" aria-selected={o.id === onglet?.id} onClick={() => setActif(o.id)}>{o.nom}</button>
            ))}
          </div>
        )}
        {onglet?.note && <p className="relais-note">{onglet.note}</p>}
        {!onglet && <p className="relais-note">La carte sera bientôt disponible.</p>}
        {(onglet?.categories || []).map((c) => (
          <div className="relais-categorie" key={c.nom}>
            <h3>{c.nom}</h3>
            {(c.plats || []).filter((p) => p.nom).map((p) => (
              <div className="relais-plat" key={p.nom}>
                <span className="relais-plat__nom">{p.nom}</span>
                {p.prix && <span className="relais-plat__prix">{p.prix}</span>}
                {p.desc && <p className="relais-plat__desc">{p.desc}</p>}
              </div>
            ))}
          </div>
        ))}
        {formules.length > 0 && (
          <div className="relais-categorie">
            <h3>{menus.formules.titre}</h3>
            {menus.formules.note && <p className="relais-note">{menus.formules.note}</p>}
            <ul className="relais-formules">
              {formules.map((f) => (
                <li key={f.nom}><strong>{f.prix}</strong>{f.nom}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

function Avis({ config }) {
  const items = (config.avis?.items || []).filter((a) => a.texte);
  if (config.sections?.avis === false || items.length === 0) return null;
  return (
    <section id="avis" className="relais-section" aria-labelledby="relais-t-avis">
      <h2 className="relais-titre" id="relais-t-avis">{config.avis?.titre || "Ils en parlent"}</h2>
      <div className="relais-avis">
        {items.map((a, i) => (
          <blockquote key={`${a.nom}-${i}`}>
            <Etoiles note={a.note} />
            <p>« {a.texte} »</p>
            <cite>{a.nom}</cite>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

function Infos({ config, reservation }) {
  const infos = config.infos || {};
  const tel = telDe(config);
  return (
    <section id="infos" className="relais-section relais-infos" aria-labelledby="relais-t-infos">
      <div>
        <h2 className="relais-titre" id="relais-t-infos">Nous trouver</h2>
        <h3>Adresse</h3>
        {infos.adresse && <p>{infos.adresse}</p>}
        {tel && <p><a href={`tel:${tel}`}>{infos.telephone}</a></p>}
        {infos.email && <p><a href={`mailto:${infos.email}`}>{infos.email}</a></p>}
        {(infos.horaires || []).length > 0 && (
          <>
            <h3>Horaires</h3>
            <ul className="relais-horaires">
              {infos.horaires.map((h) => <LigneHoraire key={h.jour} h={h} />)}
            </ul>
          </>
        )}
        <div className="relais-actions relais-actions--gauche">
          {reservation
            ? <a href={reservation} target="_blank" rel="noreferrer" className="relais-bouton relais-bouton--plein">Réserver une table</a>
            : tel && <a href={`tel:${tel}`} className="relais-bouton relais-bouton--plein">Appeler</a>}
        </div>
      </div>
      <CarteGoogle embedUrl={infos.googleMapsEmbed} adresse={infos.adresse} classe="relais-plan" />
    </section>
  );
}

function Pied({ config }) {
  const annee = new Date().getFullYear();
  const autres = (config.boutons || []).filter((b) => b.id !== "commander" && b.id !== "livraison");
  return (
    <footer className="relais-pied">
      <span className="relais-pied__nom">{config.nom}</span>
      <div className="relais-pied__liens">
        {autres.map((b) => <a key={b.id} href={b.url} target="_blank" rel="noreferrer">{b.libelle}</a>)}
        {config.reseaux?.instagram && <a href={config.reseaux.instagram} target="_blank" rel="noreferrer">Instagram</a>}
        {config.reseaux?.facebook && <a href={config.reseaux.facebook} target="_blank" rel="noreferrer">Facebook</a>}
        {/* Obligation légale : accessibles depuis chaque page du site. */}
        <a href="/mentions-legales">Mentions légales</a>
        <a href="/confidentialite">Confidentialité</a>
      </div>
      <p className="relais-pied__legal">© {annee} {config.nom}. Tous droits réservés</p>
    </footer>
  );
}

export default function RoutierTemplate({ config, mode, onChangerTheme }) {
  const reservation = lienReservation(config);
  return (
    <div className="relais">
      <Entete config={config} mode={mode} onChangerTheme={onChangerTheme} reservation={reservation} />
      <main>
        <Accueil config={config} reservation={reservation} />
        {config.sections?.apropos !== false && <Maison config={config} />}
        <Galerie config={config} />
        {config.sections?.menu !== false && <Carte config={config} />}
        <Avis config={config} />
        <Infos config={config} reservation={reservation} />
      </main>
      <Pied config={config} />
    </div>
  );
}
