// DESIGN « RIDEAU DE FER » (offre Signature) : un bistrot de quartier qui
// ouvre son rideau quand on arrive. Le nom est peint en géant sur le rideau
// métallique (lames dessinées en CSS, sans image) ; au défilement, le
// rideau se lève et découvre la salle.
//
// Mêmes données que le modèle Signature (carte à onglets et formules,
// galerie par sections, avis, infos, réservation, thème clair / sombre),
// plus l'annonce et les boutons d'action pilotés depuis le back-office.
// Rien de modifiable par le restaurateur n'est écrit en dur ici.
import { useEffect, useRef, useState } from "react";
import useImageChargee from "../hooks/useImageChargee.js";
import { fondCss } from "../utils/chargementImage.js";
import { lienReservation } from "../utils/reservation.js";
import { servicesHoraires } from "../utils/horaires.js";
import { modeOppose } from "../utils/theme.js";
import CarteGoogle from "../components/shared/CarteGoogle.jsx";
import "../styles/bien-servi.css";

const telDe = (config) => (config.infos?.telephone || "").replace(/\s/g, "");
const moinsDAnimations = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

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
    <span className="bs-etoiles" role="img" aria-label={`${n} sur 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={i <= n ? "plein" : ""}>
          <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z" />
        </svg>
      ))}
    </span>
  );
}

// Le nom sur deux lignes au plus : le premier mot, puis le reste.
function lignesDuNom(nom) {
  const mots = String(nom || "").trim().split(/\s+/).filter(Boolean);
  return mots.length <= 1 ? mots : [mots[0], mots.slice(1).join(" ")];
}

function Annonce({ annonce }) {
  if (!annonce?.texte) return null;
  return (
    <p className="bs-annonce" role="status">
      {annonce.lien ? <a href={annonce.lien} target="_blank" rel="noreferrer">{annonce.texte}</a> : annonce.texte}
    </p>
  );
}

function Entete({ config, mode, onChangerTheme, reservation, refEntete }) {
  const aGalerie = config.sections?.galerie !== false && (config.galerieSections || []).length > 0;
  const aAvis = config.sections?.avis !== false && (config.avis?.items || []).some((a) => a.texte);
  const vise = modeOppose(mode);
  const tel = telDe(config);
  return (
    <header className="bs-entete" ref={refEntete}>
      <a href="#accueil" className="bs-entete__nom">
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
          className="bs-bascule"
          onClick={() => onChangerTheme(vise)}
          aria-label={vise === "sombre" ? "Passer en mode sombre" : "Passer en mode clair"}
        >
          {vise === "sombre" ? <IconeLune /> : <IconeSoleil />}
        </button>
      )}
      {reservation ? (
        <a href={reservation} target="_blank" rel="noreferrer" className="bs-bouton bs-bouton--plein">Réserver</a>
      ) : tel ? (
        <a href={`tel:${tel}`} className="bs-bouton bs-bouton--plein">Appeler</a>
      ) : null}
    </header>
  );
}

// Le rideau monte avec le défilement : --ouverture va de 0 (baissé) à 1
// (levé) pendant la traversée de la scène. Avec « moins d'animations », le
// script ne fait rien : la CSS lève le rideau aux deux tiers, de façon fixe.
function useRideau(scene, vue) {
  useEffect(() => {
    if (moinsDAnimations() || !scene.current || !vue.current) return undefined;
    let attente = false;
    const maj = () => {
      attente = false;
      const s = scene.current;
      const v = vue.current;
      if (!s || !v) return;
      const course = (s.offsetHeight - v.offsetHeight) * 0.8;
      const p = course > 0 ? Math.min(1, Math.max(0, -s.getBoundingClientRect().top / course)) : 1;
      v.style.setProperty("--ouverture", p.toFixed(3));
    };
    const auDefilement = () => {
      if (!attente) { attente = true; requestAnimationFrame(maj); }
    };
    window.addEventListener("scroll", auDefilement, { passive: true });
    window.addEventListener("resize", auDefilement);
    maj();
    return () => {
      window.removeEventListener("scroll", auDefilement);
      window.removeEventListener("resize", auDefilement);
    };
  }, [scene, vue]);
}

function Scene({ config, reservation }) {
  const scene = useRef(null);
  const vue = useRef(null);
  const photo = useImageChargee(config.hero?.image);
  useRideau(scene, vue);
  const tel = telDe(config);
  const lignes = lignesDuNom(config.hero?.titre || config.nom);
  return (
    <section id="accueil" className="bs-scene" aria-label="Accueil" ref={scene}>
      <div className="bs-scene__vue" ref={vue}>
        <div
          className="bs-salle"
          data-charge={photo ? "oui" : "non"}
          style={{ backgroundImage: fondCss(photo), backgroundPosition: config.hero?.cadrage || undefined }}
        >
          <div className="bs-salle__texte">
            <p>
              {config.rideau?.accueil && <strong>{config.rideau.accueil}</strong>}
              {config.hero?.sousTitre}
            </p>
            {reservation ? (
              <a href={reservation} target="_blank" rel="noreferrer" className="bs-bouton bs-bouton--plein">Réserver une table</a>
            ) : tel ? (
              <a href={`tel:${tel}`} className="bs-bouton bs-bouton--plein">Appeler pour réserver</a>
            ) : null}
          </div>
        </div>
        <div className="bs-rideau">
          <div className="bs-rideau__peinture">
            <h1 style={{ "--bs-lettres": Math.max(4, ...lignes.map((l) => l.length)) }}>
              {lignes.map((l, i) => <span key={i}>{l}</span>)}
            </h1>
            {config.rideau?.sousNom && <p className="bs-rideau__sous">{config.rideau.sousNom}</p>}
            {/* Dans le bloc peint, sous le sous-titre : il ne peut plus le
                chevaucher, quelle que soit la hauteur de l'écran. */}
            <p className="bs-rideau__indice" aria-hidden="true">
              Faites défiler pour ouvrir
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
            </p>
          </div>
          <div className="bs-rideau__barre" aria-hidden="true"><span /><i /><span /></div>
        </div>
      </div>
    </section>
  );
}

function Maison({ config }) {
  const photo = useImageChargee(config.apropos?.image);
  const etiquettes = config.etiquettes || [];
  return (
    <section id="maison" className="bs-section bs-maison" aria-labelledby="bs-t-maison">
      <div>
        <h2 className="bs-titre" id="bs-t-maison">{config.apropos?.titre}</h2>
        {config.apropos?.texte && <p>{config.apropos.texte}</p>}
        {etiquettes.length > 0 && (
          <ul className="bs-etiquettes">{etiquettes.map((e) => <li key={e}>{e}</li>)}</ul>
        )}
      </div>
      <div
        className="bs-maison__photo"
        data-charge={photo ? "oui" : "non"}
        style={{ backgroundImage: fondCss(photo), backgroundPosition: config.apropos?.cadrage || undefined }}
        aria-hidden="true"
      />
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
    <section id="galerie" className="bs-section" aria-labelledby="bs-t-galerie">
      <h2 className="bs-titre" id="bs-t-galerie">{config.galerie?.titre || "Galerie"}</h2>
      {sections.length > 1 && (
        <div className="bs-filtres" role="group" aria-label="Sections de la galerie">
          <button type="button" aria-pressed={!filtre} onClick={() => setFiltre(null)}>Tout</button>
          {sections.map((s) => (
            <button key={s.id} type="button" aria-pressed={filtre === s.id} onClick={() => setFiltre(s.id)}>{s.nom}</button>
          ))}
        </div>
      )}
      <ul className="bs-galerie">
        {photos.map((p) => (
          <li key={p.url}>
            <img src={p.url} alt={p.texte || p.section} loading="lazy" />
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
  const premier = onglet?.id === onglets[0]?.id;
  return (
    <section id="carte" className="bs-section bs-carte" aria-labelledby="bs-t-carte">
      <h2 className="bs-titre" id="bs-t-carte">{menus.titre || "La carte"}</h2>
      {onglets.length > 1 && (
        <div className="bs-onglets" role="tablist" aria-label="Menus">
          {onglets.map((o) => (
            <button key={o.id} type="button" role="tab" aria-selected={o.id === onglet?.id} onClick={() => setActif(o.id)}>{o.nom}</button>
          ))}
        </div>
      )}
      {onglet?.note && <p className="bs-carte__note">{onglet.note}</p>}
      {!onglet && <p className="bs-carte__note">La carte sera bientôt disponible.</p>}
      {/* Les formules du midi accompagnent le premier onglet (la cuisine). */}
      {premier && formules.length > 0 && (
        <div className="bs-formules">
          {menus.formules.titre && <h3>{menus.formules.titre}</h3>}
          {menus.formules.note && <p className="bs-carte__note">{menus.formules.note}</p>}
          <ul>
            {formules.map((f) => <li key={f.nom}><span>{f.nom}</span><strong>{f.prix}</strong></li>)}
          </ul>
        </div>
      )}
      <div className="bs-categories">
        {(onglet?.categories || []).map((c) => (
          <div className="bs-categorie" key={c.nom}>
            <h3>{c.nom}</h3>
            <ul>
              {(c.plats || []).filter((p) => p.nom).map((p) => (
                <li className="bs-plat" key={p.nom}>
                  <span className="bs-plat__nom">{p.nom}</span>
                  {p.prix && <span className="bs-plat__prix">{p.prix}</span>}
                  {p.desc && <p className="bs-plat__desc">{p.desc}</p>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Avis({ config }) {
  const items = (config.avis?.items || []).filter((a) => a.texte);
  if (config.sections?.avis === false || items.length === 0) return null;
  return (
    <section id="avis" className="bs-section bs-avis" aria-labelledby="bs-t-avis">
      <h2 className="bs-titre" id="bs-t-avis">{config.avis?.titre || "Ils en parlent"}</h2>
      <div className="bs-avis__liste">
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
  const autres = (config.boutons || []).filter((b) => b.url);
  return (
    <section id="infos" className="bs-section bs-infos" aria-labelledby="bs-t-infos">
      <div>
        <h2 className="bs-titre" id="bs-t-infos">Venir</h2>
        {(infos.adresse || tel || infos.email) && <h3>Adresse</h3>}
        {infos.adresse && <p>{infos.adresse}</p>}
        {tel && <p><a href={`tel:${tel}`}>{infos.telephone}</a></p>}
        {infos.email && <p><a href={`mailto:${infos.email}`}>{infos.email}</a></p>}
        {(infos.horaires || []).length > 0 && (
          <>
            <h3>Horaires</h3>
            <ul className="bs-horaires">
              {infos.horaires.map((h) => {
                const services = servicesHoraires(h.heures);
                return (
                  <li key={h.jour}>
                    <span>{h.jour}</span>
                    <span className="bs-services">
                      {services.length ? services.map((s, i) => <span key={i}>{s}</span>) : h.heures}
                    </span>
                  </li>
                );
              })}
            </ul>
          </>
        )}
        <div className="bs-actions">
          {reservation ? (
            <a href={reservation} target="_blank" rel="noreferrer" className="bs-bouton bs-bouton--plein">Réserver une table</a>
          ) : tel ? (
            <a href={`tel:${tel}`} className="bs-bouton bs-bouton--plein">Appeler</a>
          ) : null}
          {autres.map((b) => (
            <a key={b.id} href={b.url} target="_blank" rel="noreferrer" className="bs-bouton bs-bouton--contour">{b.libelle}</a>
          ))}
        </div>
      </div>
      <CarteGoogle embedUrl={infos.googleMapsEmbed} adresse={infos.adresse} classe="bs-plan" />
    </section>
  );
}

function Pied({ config }) {
  const annee = new Date().getFullYear();
  return (
    <footer className="bs-pied">
      <span className="bs-pied__nom">{config.nom}</span>
      <div className="bs-pied__liens">
        {config.reseaux?.instagram && <a href={config.reseaux.instagram} target="_blank" rel="noreferrer">Instagram</a>}
        {config.reseaux?.facebook && <a href={config.reseaux.facebook} target="_blank" rel="noreferrer">Facebook</a>}
        {/* Obligation légale : accessibles depuis chaque page du site. */}
        <a href="/mentions-legales">Mentions légales</a>
        <a href="/confidentialite">Confidentialité</a>
      </div>
      <p className="bs-pied__legal">© {annee} {config.nom}. Tous droits réservés</p>
    </footer>
  );
}

// La hauteur de l'en-tête collé (logo, menu sur deux lignes au téléphone)
// cale la scène du rideau juste dessous.
function useHauteurEntete(entete, racine) {
  useEffect(() => {
    const e = entete.current;
    const r = racine.current;
    if (!e || !r || typeof ResizeObserver === "undefined") return undefined;
    const maj = () => r.style.setProperty("--bs-entete", `${e.offsetHeight}px`);
    const obs = new ResizeObserver(maj);
    obs.observe(e);
    maj();
    return () => obs.disconnect();
  }, [entete, racine]);
}

export default function BienServiTemplate({ config, mode, onChangerTheme }) {
  const reservation = lienReservation(config);
  const racine = useRef(null);
  const entete = useRef(null);
  useHauteurEntete(entete, racine);
  return (
    <div className="bien-servi" ref={racine}>
      <Annonce annonce={config.annonce} />
      <Entete config={config} mode={mode} onChangerTheme={onChangerTheme} reservation={reservation} refEntete={entete} />
      <main>
        <Scene config={config} reservation={reservation} />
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
