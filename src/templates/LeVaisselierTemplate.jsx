// DESIGN « FAÏENCE PEINTE » (offre Prestige, plusieurs pages, bilingue) :
// un bistrot raconté par sa vaisselle. Le site est un vaisselier : photos et
// illustrations posées dans des assiettes au marli festonné de bleu, ou dans
// des arcades ; légendes en italique, comme les « assiettes parlantes » du
// XIXᵉ siècle. Émail ivoire, bleu de grand feu, brun de manganèse, un filet
// de rouge de fer ; nappe à carreaux bleus en clôture.
//
// Sept pages : accueil, carte, cave, maison, galerie, privatiser, infos et
// questions fréquentes. Mêmes données que le modèle Prestige (textes par
// langue, carte à onglets et formules, histoire, galerie, réservation),
// plus les blocs du back-office. Rien de modifiable par le restaurateur
// n'est écrit en dur ici : tout vient de `config`.
//
// Les mouvements (assiettes qui se posent, bord qui tourne au défilement,
// assiette du jour qui roule, frise, nappe qui se déplie, mur d'assiettes
// qui se balancent) partent toujours d'un état lisible : les états cachés
// n'existent que sous `data-anime="oui"`, posé une fois le script chargé et
// jamais pour qui demande moins d'animations.
import { useEffect, useId, useRef, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import useImageChargee from "../hooks/useImageChargee.js";
import { moinsDAnimations, useProgression, useVu } from "../hooks/useDefilement.js";
import { fondCss } from "../utils/chargementImage.js";
import { lienReservation } from "../utils/reservation.js";
import { capaciteActive } from "../utils/capacites.js";
import { pagePrivatiser } from "../utils/contenus.js";
import { servicesHoraires } from "../utils/horaires.js";
import { modeOppose } from "../utils/theme.js";
import CarteGoogle from "../components/shared/CarteGoogle.jsx";
import LienInterne from "../components/shared/LienInterne.jsx";
import ScrollToTop from "../components/premium/ScrollToTop.jsx";
import "../styles/le-vaisselier.css";

const telDe = (config) => (config.infos?.telephone || "").replace(/\s/g, "");
const estFerme = (heures) => /ferm|closed/i.test(heures || "");

// ---------- Petits signes peints ----------

const ICONES = {
  couverts: "M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 3c-2 1.5-2.5 4-2.5 7h3V21M16.5 10V3",
  verre: "M7 3h10c0 4-1.5 8-5 8S7 7 7 3zM12 11v8M8 21h8",
  cloche: "M3 17h18M5 17a7 7 0 0 1 14 0M12 8V6M10.5 6h3",
  plan: "M12 21s-6-5.4-6-10a6 6 0 0 1 12 0c0 4.6-6 10-6 10zM12 8.8a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4z",
};

function Icone({ nom }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" d={ICONES[nom]} />
    </svg>
  );
}

// Le fleuron des faïences : quatre pétales et un cœur.
function Fleuron() {
  return (
    <svg className="lv-fleuron" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M10 1.5c1.6 2 1.6 4.6 0 6.6-1.6-2-1.6-4.6 0-6.6zM10 11.9c1.6 2 1.6 4.6 0 6.6-1.6-2-1.6-4.6 0-6.6zM1.5 10c2-1.6 4.6-1.6 6.6 0-2 1.6-4.6 1.6-6.6 0zM11.9 10c2-1.6 4.6-1.6 6.6 0-2 1.6-4.6 1.6-6.6 0z" />
      <circle cx="10" cy="10" r="1.6" fill="currentColor" />
    </svg>
  );
}

function IconeLune() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

function IconeSoleil() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
    </svg>
  );
}

function IconeMenu() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

// Un titre en deux temps : la première partie en bleu, la seconde en
// italique rouge (« Les classiques *de la maison* »). Une simple chaîne
// reste un titre d'un seul tenant.
function Titre({ texte }) {
  if (!Array.isArray(texte)) return texte || null;
  const [debut, fin] = texte;
  return <>{debut}{fin && <> <em>{fin}</em></>}</>;
}
const titreTexte = (texte) => (Array.isArray(texte) ? texte.join(" ") : texte || "");

// Le feston bleu sous un titre : il se peint de gauche à droite en entrant
// à l'écran.
function Feston({ className = "" }) {
  const [ref, vu] = useVu(0.6);
  return <div ref={ref} className={`lv-feston ${className}`} data-vu={vu ? "oui" : "non"} aria-hidden="true" />;
}

// ---------- Photos et assiettes ----------

// Une photo posée depuis le back-office : émail tant qu'elle n'est pas
// arrivée, puis fondu ; son point de cadrage est respecté.
function Photo({ config, id, className = "" }) {
  const url = useImageChargee(config.images?.[id]);
  return (
    <div
      className={`lv-photo ${className}`}
      data-charge={url ? "oui" : "non"}
      style={{ backgroundImage: fondCss(url), backgroundPosition: config.cadrages?.[id] || undefined }}
      aria-hidden="true"
    />
  );
}

// L'assiette : un marli décoré (godrons bleus, filet rouge au bord) qui peut
// tourner seul, et un bassin où se pose la photo, l'illustration ou un signe.
// `attache` : le fil de fer du vaisselier qui la tient au mur.
function Assiette({ config, id, className = "", attache = false, marli, style, children }) {
  return (
    <div className={`lv-assiette ${className}`} style={style}>
      {attache && <span className="lv-attache" aria-hidden="true" />}
      <span className="lv-assiette__marli" aria-hidden="true" />
      <div className="lv-assiette__bassin">
        {id ? <Photo config={config} id={id} /> : children}
      </div>
      {marli && <MarliTexte texte={marli} />}
      <span className="lv-assiette__reflet" aria-hidden="true" />
    </div>
  );
}

// Le nom écrit sur le marli, en cercle : la phrase est répétée autant de fois
// qu'elle tient, puis étirée pour faire le tour exact (pas de couture).
function MarliTexte({ texte }) {
  const id = `lv-marli-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const tours = Math.max(1, Math.round(64 / Math.max(texte.length, 1)));
  return (
    <svg className="lv-marli-texte" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <defs><path id={id} d="M50 50m-36.3 0a36.3 36.3 0 1 1 72.6 0a36.3 36.3 0 1 1-72.6 0" /></defs>
      <text><textPath href={`#${id}`} textLength="226" lengthAdjust="spacing">{texte.repeat(tours)}</textPath></text>
    </svg>
  );
}

// Le nom de l'accueil, posé lettre par lettre comme on accroche les
// assiettes. Les lecteurs d'écran lisent le nom entier, une seule fois.
function Lettres({ texte, depart = 0 }) {
  let rang = 0;
  return (
    <span className="lv-lettres" aria-hidden="true">
      {String(texte || "").split(" ").map((mot, m) => (
        <span className="lv-mot" key={m}>
          {[...mot].map((l) => {
            rang += 1;
            return <span key={rang} className="lv-lettre" style={{ "--lv-i": rang + depart }}>{l}</span>;
          })}
        </span>
      ))}
    </span>
  );
}

// ---------- Navigation ----------

function Langue({ lang, setLang, t }) {
  return (
    <div className="lv-langue" role="group" aria-label={t.nav.langue}>
      {["fr", "en"].map((l) => (
        <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
      ))}
    </div>
  );
}

function BoutonReserver({ config, t, classe = "lv-bouton lv-bouton--bleu", texte }) {
  const reservation = lienReservation(config);
  const tel = telDe(config);
  const contenu = texte || t.nav.reserverTable;
  if (reservation) return <a href={reservation} target="_blank" rel="noreferrer" className={classe}>{contenu}</a>;
  if (tel) return <a href={`tel:${tel}`} className={classe}>{contenu}</a>;
  return <LienInterne to="/infos" className={classe}>{contenu}</LienInterne>;
}

// Les pages de la navigation : une page n'apparaît que si sa fonctionnalité
// est active pour ce restaurant.
function pagesDe(config, t) {
  return [
    capaciteActive(config, "menu") && { to: "/carte", label: t.nav.carte },
    capaciteActive(config, "cave") && { to: "/cave", label: t.nav.cave },
    capaciteActive(config, "apropos") && { to: "/maison", label: t.nav.maison },
    capaciteActive(config, "galerie") && (config.galerieSections || []).length > 0 && { to: "/galerie", label: t.nav.galerie },
    capaciteActive(config, "privatisation") && config.privatisation && { to: "/privatiser", label: t.nav.privatiser },
    { to: "/infos", label: t.nav.infos },
  ].filter(Boolean);
}

// L'en-tête : la navigation de part et d'autre du nom, comme une enseigne.
function Entete({ config, t, lang, setLang, mode, onChangerTheme, nomVisible }) {
  const { pathname } = useLocation();
  const [ouvert, setOuvert] = useState(false);
  useEffect(() => setOuvert(false), [pathname]);
  const vise = modeOppose(mode);
  const pages = pagesDe(config, t);
  const moitie = Math.ceil(pages.length / 2);
  const lien = (p) => (
    <LienInterne key={p.to} to={p.to} aria-current={pathname === p.to ? "page" : undefined}>{p.label}</LienInterne>
  );
  // Sur l'accueil, le petit nom attend que le grand nom sorte de l'écran :
  // jamais deux fois le nom dans le même regard.
  const nomCache = pathname === "/" && nomVisible;
  return (
    <>
      <header className="lv-entete" data-ouvert={ouvert ? "oui" : "non"}>
        <div className="lv-entete__barre">
          <button className="lv-icone lv-entete__menu" type="button" aria-expanded={ouvert} aria-controls="lv-nav-mobile"
            aria-label={ouvert ? t.nav.fermer : t.nav.menu} onClick={() => setOuvert(!ouvert)}>
            <IconeMenu />
          </button>
          <nav className="lv-nav lv-nav--gauche" aria-label="Navigation principale">{pages.slice(0, moitie).map(lien)}</nav>
          <LienInterne to="/" className="lv-entete__nom" data-cache={nomCache ? "oui" : "non"} aria-label={config.nom}>
            {config.logo ? <img src={config.logo} alt="" /> : <><strong>{config.nom}</strong>{t.hero.label && <span>{t.hero.label}</span>}</>}
          </LienInterne>
          <div className="lv-entete__droite">
            <nav className="lv-nav" aria-label="Navigation principale (suite)">{pages.slice(moitie).map(lien)}</nav>
            <div className="lv-entete__coin">
              {capaciteActive(config, "bilingue") && <Langue lang={lang} setLang={setLang} t={t} />}
              {config.sections?.theme && (
                <button type="button" className="lv-icone" onClick={() => onChangerTheme(vise)}
                  aria-label={vise === "sombre" ? t.nav.nuit : t.nav.jour}>
                  {vise === "sombre" ? <IconeLune /> : <IconeSoleil />}
                </button>
              )}
              <BoutonReserver config={config} t={t} classe="lv-bouton lv-bouton--bleu lv-entete__reserver" texte={t.nav.reserver} />
            </div>
          </div>
        </div>
      </header>
      {/* Téléphone : le menu s'ouvre vers le bas, sous l'en-tête. */}
      <nav id="lv-nav-mobile" className="lv-nav-mobile" data-ouvert={ouvert ? "oui" : "non"} aria-label="Navigation (téléphone)">
        {pages.map(lien)}
        <div className="lv-nav-mobile__bas">
          <BoutonReserver config={config} t={t} />
          {capaciteActive(config, "bilingue") && <Langue lang={lang} setLang={setLang} t={t} />}
        </div>
      </nav>
    </>
  );
}

function Horaires({ horaires }) {
  return (
    <ul className="lv-horaires">
      {horaires.map((h) => {
        const services = servicesHoraires(h.heures);
        return (
          <li key={h.jour}>
            <span className="lv-horaires__jour">{h.jour}</span>
            <span className={`lv-horaires__heures${estFerme(h.heures) ? " lv-ferme" : ""}`}>
              {services.length ? services.map((s, k) => <span key={k}>{s}</span>) : h.heures}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

// ---------- L'accueil ----------

// Le vaisselier : une grande assiette au centre, dont le bord porte le nom
// et tourne avec le défilement ; deux assiettes accrochées de travers qui se
// balancent sur leur fil. À l'arrivée, elles se posent une à une en tournant.
function Vaisselier({ config, t, refNom }) {
  const refScene = useProgression("--lv-p");
  return (
    <section className="lv-vaisselier" aria-labelledby="lv-t-nom" ref={refScene}>
      <div className="lv-vaisselier__mur">
        <Assiette config={config} id="assiette1" attache className="lv-assiette--cote lv-assiette--gauche lv-pose" />
        <Assiette config={config} id="illustration1" attache marli={t.hero.marli} className="lv-assiette--centre lv-pose" />
        <Assiette config={config} id="assiette2" attache className="lv-assiette--cote lv-assiette--droite lv-pose" />
      </div>
      <h1 id="lv-t-nom" ref={refNom} aria-label={`${t.hero.surtitre ? `${t.hero.surtitre}, ` : ""}${t.hero.titre || config.nom}`}>
        {t.hero.surtitre && <em aria-hidden="true">{t.hero.surtitre}</em>}
        <Lettres texte={t.hero.titre || config.nom} depart={6} />
      </h1>
      {t.hero.legende && <p className="lv-legende lv-vaisselier__legende">{t.hero.legende}</p>}
      <p className="lv-actions lv-centre lv-vaisselier__actions">
        <BoutonReserver config={config} t={t} />
        {capaciteActive(config, "menu") && <LienInterne to="/carte" className="lv-bouton lv-bouton--trait">{t.hero.voirCarte}</LienInterne>}
      </p>
    </section>
  );
}

// Le service : quatre petites assiettes qui mènent aux pages.
function Service({ config, t }) {
  const [ref, vu] = useVu(0.3);
  const s = t.service || {};
  const reservation = lienReservation(config);
  const tel = telDe(config);
  const liens = [
    s.reserver && { cle: "reserver", icone: "cloche", ...s.reserver, href: reservation || (tel ? `tel:${tel}` : null), externe: Boolean(reservation), to: "/infos" },
    s.carte && capaciteActive(config, "menu") && { cle: "carte", icone: "couverts", ...s.carte, to: "/carte" },
    s.cave && capaciteActive(config, "cave") && { cle: "cave", icone: "verre", ...s.cave, to: "/cave" },
    s.venir && { cle: "venir", icone: "plan", ...s.venir, to: "/infos" },
  ].filter(Boolean);
  if (!liens.length) return null;
  const contenu = (l) => (
    <>
      <Assiette className="lv-assiette--petite"><Icone nom={l.icone} /></Assiette>
      <strong>{l.titre}</strong>
      <span>{l.texte}</span>
    </>
  );
  return (
    <section className="lv-conteneur" aria-label={s.titre}>
      <div className="lv-service" ref={ref} data-vu={vu ? "oui" : "non"}>
        {liens.map((l, k) => {
          const style = { "--lv-rang": k };
          if (l.href) return <a key={l.cle} href={l.href} style={style} {...(l.externe ? { target: "_blank", rel: "noreferrer" } : {})}>{contenu(l)}</a>;
          return <LienInterne key={l.cle} to={l.to} style={style}>{contenu(l)}</LienInterne>;
        })}
      </div>
    </section>
  );
}

// La frise de faïence : une bande bleue bordée de festons, les horaires et
// quelques phrases peints dessus, qui défile sans fin (deux copies, la
// seconde invisible aux lecteurs d'écran).
function Frise({ config, t }) {
  const horaires = (Array.isArray(config.infos?.horaires) ? config.infos.horaires : [])
    .filter((h) => !estFerme(h.heures))
    .map((h) => `${h.jour} ${servicesHoraires(h.heures).join(" et ") || h.heures}`);
  const elements = [...horaires, ...(t.frise || [])];
  if (!elements.length) return null;
  const suite = (cache) => (
    <div className="lv-frise__suite" aria-hidden={cache || undefined}>
      {elements.map((e, k) => <span key={k}>{e}<Fleuron /></span>)}
    </div>
  );
  return (
    <div className="lv-frise" role="marquee" aria-label={elements.join(", ")}>
      <div className="lv-frise__piste">{suite(false)}{suite(true)}</div>
    </div>
  );
}

// L'assiette du jour : elle roule depuis le bord jusqu'à sa place.
function DuJour({ config, t }) {
  const [ref, vu] = useVu(0.3);
  const d = t.duJour;
  if (!d) return null;
  return (
    <section className="lv-section lv-conteneur lv-du-jour" aria-labelledby="lv-t-jour" ref={ref} data-vu={vu ? "oui" : "non"}>
      <Assiette config={config} id="dujour" className="lv-assiette--roule" />
      <div className="lv-du-jour__texte">
        <h2 className="lv-titre" id="lv-t-jour"><Titre texte={d.titre} /></h2>
        {d.texte && <p>{d.texte}</p>}
        {(d.etiquette || d.prix) && (
          <p className="lv-ardoise"><span className="lv-legende">{d.etiquette}</span>{d.prix && <strong>{d.prix}</strong>}</p>
        )}
      </div>
    </section>
  );
}

// Les classiques : trois assiettes distribuées comme des cartes.
function Classiques({ config, t }) {
  const [ref, vu] = useVu(0.2);
  const c = t.classiques;
  if (!c?.plats?.length) return null;
  return (
    <section className="lv-section lv-section--suite lv-conteneur" aria-labelledby="lv-t-classiques">
      <h2 className="lv-titre lv-centre" id="lv-t-classiques"><Titre texte={c.titre} /></h2>
      <Feston />
      <div className="lv-trois" ref={ref} data-vu={vu ? "oui" : "non"}>
        {c.plats.slice(0, 3).map((p, k) => (
          <article key={p.nom} style={{ "--lv-rang": k }}>
            <Assiette config={config} id={`saison${k + 1}`} />
            <h3>{p.nom}</h3>
            {p.texte && <p>{p.texte}</p>}
            {p.prix && <span className="lv-prix">{p.prix}</span>}
          </article>
        ))}
      </div>
      {capaciteActive(config, "menu") && (
        <p className="lv-actions lv-centre lv-actions--large"><LienInterne to="/carte" className="lv-bouton lv-bouton--trait">{c.bouton}</LienInterne></p>
      )}
    </section>
  );
}

// Trois arcades bleues : elles montent une à une, et l'image glisse
// lentement dedans au défilement, comme vue par une fenêtre.
function Arcades({ config, ids, noms = [], className = "" }) {
  const [refVu, vu] = useVu(0.15);
  const refP = useProgression("--lv-p");
  return (
    <div className={`lv-arcades ${className}`} ref={(el) => { refVu.current = el; refP.current = el; }} data-vu={vu ? "oui" : "non"}>
      {ids.map((id, k) => (
        <figure className="lv-arcade" key={id} style={{ "--lv-rang": k }}>
          <div className="lv-arcade__cadre"><div className="lv-arcade__fenetre"><Photo config={config} id={id} className="lv-arcade__photo" /></div></div>
          {noms[k] && <figcaption>{noms[k]}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

// La cave : une bande bleu de grand feu, la liste comme un menu-carton qui
// se redresse en entrant à l'écran.
function CaveAccueil({ config, t }) {
  const refP = useProgression("--lv-p");
  const c = t.caveAccueil;
  const cuvees = config.cuvees || [];
  return (
    <section className="lv-section lv-bande-bleue" aria-labelledby="lv-t-cave" ref={refP}>
      <div className="lv-conteneur lv-cave">
        <div>
          <h2 className="lv-titre" id="lv-t-cave"><Titre texte={c.titre} /></h2>
          {c.texte && <p className="lv-cave__texte">{c.texte}</p>}
          <p className="lv-actions"><LienInterne to="/cave" className="lv-bouton lv-bouton--clair">{c.bouton}</LienInterne></p>
        </div>
        {cuvees.length > 0 && (
          <div className="lv-carton">
            <h3>{c.carton}</h3>
            <ul>
              {cuvees.map((v) => (
                <li key={v.nom}>
                  <span className="lv-carton__an">{v.millesime}</span>
                  <span className="lv-carton__vin">{v.nom}{v.region && <small>{v.region}</small>}</span>
                  <span className="lv-carton__prix">{v.prix}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

// Le mur d'assiettes : les photos de la galerie posées dans des assiettes
// accrochées, qui défilent sans fin en se balançant sur leur fil.
function MurAssiettes({ config, t }) {
  const galerie = (config.galerieSections || []).flatMap((s) => s.photos.map((p) => ({ url: p.url, texte: p.texte || s.nom })));
  const photos = galerie.slice(0, 10);
  if (photos.length < 3) return null;
  const suite = (cache) => (
    <ul className="lv-mur__suite" aria-hidden={cache || undefined}>
      {photos.map((p, k) => (
        <li key={k} style={{ "--lv-rang": k }}>
          <div className="lv-assiette lv-assiette--mur">
            <span className="lv-attache" aria-hidden="true" />
            <span className="lv-assiette__marli" aria-hidden="true" />
            <div className="lv-assiette__bassin"><img src={p.url} alt={cache ? "" : p.texte} loading="lazy" /></div>
            <span className="lv-assiette__reflet" aria-hidden="true" />
          </div>
        </li>
      ))}
    </ul>
  );
  const m = t.mur || {};
  return (
    <section className="lv-section lv-mur" aria-labelledby="lv-t-mur">
      <div className="lv-conteneur lv-centre">
        <h2 className="lv-titre" id="lv-t-mur"><Titre texte={m.titre} /></h2>
        <Feston />
        {m.texte && <p className="lv-legende lv-mur__texte">{m.texte}</p>}
      </div>
      <div className="lv-mur__piste">{suite(false)}{suite(true)}</div>
      {capaciteActive(config, "galerie") && (
        <p className="lv-actions lv-centre"><LienInterne to="/galerie" className="lv-bouton lv-bouton--trait">{m.bouton}</LienInterne></p>
      )}
    </section>
  );
}

// Horaires et presse (ou, à défaut, les avis).
function Soir({ config, t }) {
  const [ref, vu] = useVu(0.2);
  const horaires = Array.isArray(config.infos?.horaires) ? config.infos.horaires : [];
  const presse = config.presse || [];
  const avis = (config.avis?.items || []).filter((a) => a.texte);
  const citations = (presse.length ? presse.map((c) => ({ texte: c.citation, nom: c.source })) : avis).slice(0, 3);
  if (!horaires.length && !citations.length) return null;
  return (
    <section className="lv-section lv-conteneur lv-soir" aria-label={titreTexte(t.horaires.titre)} ref={ref} data-vu={vu ? "oui" : "non"}>
      {horaires.length > 0 && (
        <div>
          <h2 className="lv-titre"><Titre texte={t.horaires.titre} /></h2>
          <Horaires horaires={horaires} />
        </div>
      )}
      {citations.length > 0 && (
        <div className="lv-presse" aria-label={presse.length ? t.presseTitre : t.avisTitre}>
          {citations.map((c, k) => (
            <blockquote key={k} style={{ "--lv-rang": k }}>
              <p>« {c.texte} »</p>
              {c.nom && <cite>{c.nom}</cite>}
            </blockquote>
          ))}
        </div>
      )}
    </section>
  );
}

// Réserver : la nappe à carreaux bleus, et la carte qui se déplie dessus.
function Nappe({ config, t }) {
  const [ref, vu] = useVu(0.35);
  const n = t.nappe;
  const privatiser = capaciteActive(config, "privatisation") && config.privatisation;
  return (
    <section className="lv-section lv-nappe" aria-labelledby="lv-t-reserver" ref={ref} data-vu={vu ? "oui" : "non"}>
      <div className="lv-nappe__carte">
        <h2 className="lv-titre" id="lv-t-reserver"><Titre texte={n.titre} /></h2>
        {n.texte && <p>{n.texte}</p>}
        <p className="lv-actions lv-centre">
          <BoutonReserver config={config} t={t} />
          {privatiser && <LienInterne to="/privatiser" className="lv-bouton lv-bouton--trait">{n.privatiser}</LienInterne>}
        </p>
      </div>
    </section>
  );
}

function Accueil({ config, t, refNom }) {
  const a = t.arcades;
  return (
    <>
      <Vaisselier config={config} t={t} refNom={refNom} />
      <Service config={config} t={t} />
      <Frise config={config} t={t} />
      <DuJour config={config} t={t} />
      <Classiques config={config} t={t} />
      {a && (
        <section className="lv-section lv-section--suite lv-conteneur" aria-labelledby="lv-t-arcades">
          <h2 className="lv-titre lv-centre" id="lv-t-arcades"><Titre texte={a.titre} /></h2>
          <Feston className="lv-feston--espace" />
          <Arcades config={config} ids={["illustration2", "illustration3", "illustration4"]} noms={a.noms} />
          {a.legende && <p className="lv-legende lv-centre lv-arcades__legende">{a.legende}</p>}
        </section>
      )}
      {capaciteActive(config, "cave") && <CaveAccueil config={config} t={t} />}
      <MurAssiettes config={config} t={t} />
      <Soir config={config} t={t} />
      <Nappe config={config} t={t} />
    </>
  );
}

// ---------- Les pages ----------

function TitrePage({ titre, chapo }) {
  return (
    <header className="lv-titre-page lv-conteneur">
      <h1>{titre}</h1>
      <Feston />
      {chapo && <p>{chapo}</p>}
    </header>
  );
}

function Carte({ t }) {
  const { hash } = useLocation();
  const carte = t.carte || {};
  const onglets = carte.onglets || [];
  const depuisAdresse = onglets.find((o) => `#${o.id}` === hash);
  const [actif, setActif] = useState(depuisAdresse?.id || onglets[0]?.id);
  const refOnglets = useRef(null);
  // Arrivée par un lien vers un onglet (« Toute la carte des vins ») : on
  // l'ouvre et on amène les onglets sous l'en-tête.
  useEffect(() => {
    if (!depuisAdresse) return;
    setActif(depuisAdresse.id);
    refOnglets.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [depuisAdresse]);
  const onglet = onglets.find((o) => o.id === actif) || onglets[0];
  const formules = carte.formules?.items || [];
  return (
    <>
      <TitrePage titre={carte.titre} chapo={carte.chapo} />
      <section className="lv-conteneur lv-page-corps" aria-label={carte.titre}>
        {formules.length > 0 && (
          <>
            <div className="lv-formules">
              {formules.map((f) => <div key={f.nom}><span>{f.nom}</span><strong>{f.prix}</strong></div>)}
            </div>
            {carte.formules.note && <p className="lv-formules__note">{carte.formules.note}</p>}
          </>
        )}
        {onglets.length > 1 && (
          <div className="lv-onglets" role="tablist" aria-label={carte.titre} ref={refOnglets}>
            {onglets.map((o) => (
              <button key={o.id} type="button" role="tab" aria-selected={o.id === onglet?.id} onClick={() => setActif(o.id)}>{o.nom}</button>
            ))}
          </div>
        )}
        {!onglet && <p className="lv-note">{carte.carteVide}</p>}
        {onglet?.note && <p className="lv-note">{onglet.note}</p>}
        <div className="lv-categories" key={onglet?.id}>
          {(onglet?.categories || []).map((c) => (
            <div className="lv-categorie" key={c.nom}>
              <h3>{c.nom}</h3>
              <ul>
                {(c.plats || []).filter((p) => p.nom).map((p) => (
                  <li className="lv-plat" key={p.nom}>
                    <span className="lv-plat__nom">{p.nom}</span>
                    {p.prix && <span className="lv-plat__prix">{p.prix}</span>}
                    {p.desc && <p className="lv-plat__desc">{p.desc}</p>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function Cave({ config, t }) {
  const [ref, vu] = useVu(0.2);
  const cuvees = config.cuvees || [];
  const vins = (t.carte?.onglets || []).find((o) => /vin|wine/i.test(o.nom));
  return (
    <>
      <TitrePage titre={t.cave.titre} chapo={t.cave.chapo} />
      <section className="lv-conteneur lv-page-corps">
        <Arcades config={config} ids={["cave1", "cave2", "cave3"]} className="lv-arcades--page" />
        {cuvees.length > 0 && (
          <>
            <h2 className="lv-titre lv-centre"><Titre texte={t.cave.cuveesTitre} /></h2>
            <Feston className="lv-feston--espace" />
            <div className="lv-cuvees" ref={ref} data-vu={vu ? "oui" : "non"}>
              {cuvees.map((c, k) => (
                <article className="lv-cuvee" key={c.nom} style={{ "--lv-rang": k }}>
                  <Assiette className="lv-assiette--cuvee"><span className="lv-cuvee__an">{c.millesime || "—"}</span></Assiette>
                  <h3>{c.nom}</h3>
                  <p>{[c.region, c.prix].filter(Boolean).join(" · ")}</p>
                </article>
              ))}
            </div>
          </>
        )}
        {vins && capaciteActive(config, "menu") && (
          <p className="lv-actions lv-centre lv-actions--large"><LienInterne to={`/carte#${vins.id}`} className="lv-bouton lv-bouton--trait">{t.cave.toutesLesVins}</LienInterne></p>
        )}
      </section>
    </>
  );
}

function Recit({ config, bloc, k }) {
  const [ref, vu] = useVu(0.25);
  return (
    <div ref={ref} data-vu={vu ? "oui" : "non"} className={`lv-histoire${k % 2 ? " lv-histoire--inverse" : ""}`}>
      <Assiette config={config} id={`maison${k + 1}`} className="lv-assiette--recit" />
      <div>
        <h2>{bloc.titre}</h2>
        {String(bloc.texte || "").split(/\n+/).map((p) => <p key={p}>{p}</p>)}
      </div>
    </div>
  );
}

function Maison({ config, t }) {
  const h = t.histoire;
  return (
    <>
      <TitrePage titre={h.titre} chapo={h.chapo} />
      <section className="lv-conteneur lv-page-corps">
        {(h.blocs || []).slice(0, 2).map((b, k) => <Recit key={k} config={config} bloc={b} k={k} />)}
      </section>
    </>
  );
}

function Galerie({ config, t }) {
  const sections = config.galerieSections || [];
  const [filtre, setFiltre] = useState(null);
  const photos = sections
    .filter((s) => !filtre || s.id === filtre)
    .flatMap((s) => s.photos.map((p) => ({ ...p, section: s.nom })));
  return (
    <>
      <TitrePage titre={t.galerie.titre} />
      <section className="lv-conteneur lv-page-corps">
        {sections.length > 1 && (
          <div className="lv-filtres" role="group" aria-label={t.galerie.titre}>
            <button type="button" aria-pressed={!filtre} onClick={() => setFiltre(null)}>{t.galerie.tout}</button>
            {sections.map((s) => (
              <button key={s.id} type="button" aria-pressed={filtre === s.id} onClick={() => setFiltre(s.id)}>{s.nom}</button>
            ))}
          </div>
        )}
        <ul className="lv-galerie">
          {photos.map((p) => (
            <li key={p.url}><img src={p.url} alt={p.texte || p.section} loading="lazy" /></li>
          ))}
        </ul>
      </section>
    </>
  );
}

function Privatiser({ config, t }) {
  const p = config.privatisation || { intro: "", salons: [], email: "" };
  const email = p.email || config.infos?.email || "";
  return (
    <>
      <TitrePage titre={t.privatiser.titre} chapo={p.intro || t.privatiser.chapo} />
      <section className="lv-conteneur lv-page-corps">
        <div className="lv-salons">
          {p.salons.map((s, k) => (
            <article className="lv-salon" key={s.nom}>
              <div className="lv-salon__cadre"><Photo config={config} id={`prive${k + 1}`} className="lv-salon__photo" /></div>
              <h2>{s.nom}</h2>
              {s.capacite && <p className="lv-salon__capacite">{s.capacite}</p>}
              {s.texte && <p>{s.texte}</p>}
            </article>
          ))}
        </div>
        <div className="lv-devis">
          <h2 className="lv-titre"><Titre texte={t.privatiser.devisTitre} /></h2>
          <p>{t.privatiser.devisTexte}</p>
          {email ? (
            <a href={`mailto:${email}?subject=${encodeURIComponent(t.privatiser.devisSujet)}`} className="lv-bouton lv-bouton--bleu">{t.privatiser.devisBouton}</a>
          ) : (
            <BoutonReserver config={config} t={t} texte={t.infos.appeler} />
          )}
        </div>
      </section>
    </>
  );
}

function Infos({ config, t }) {
  const infos = config.infos || {};
  const tel = telDe(config);
  const faq = config.faq || [];
  const cadeaux = (config.boutons || []).find((b) => b.id === "cadeaux");
  const horaires = Array.isArray(infos.horaires) ? infos.horaires : [];
  return (
    <>
      <TitrePage titre={t.infos.titre} />
      <section className="lv-conteneur lv-infos">
        <div>
          {(infos.adresse || infos.metro || tel) && <h2>{t.infos.adresse}</h2>}
          {infos.adresse && <p>{infos.adresse}{infos.metro && <><br />{t.infos.metro} {infos.metro}</>}</p>}
          {tel && <p><a href={`tel:${tel}`}>{infos.telephone}</a></p>}
          {infos.email && <p><a href={`mailto:${infos.email}`}>{infos.email}</a></p>}
          {horaires.length > 0 && (
            <>
              <h2>{t.infos.horaires}</h2>
              <Horaires horaires={horaires} />
            </>
          )}
          <p className="lv-actions">
            <BoutonReserver config={config} t={t} />
            {cadeaux && <a href={cadeaux.url} target="_blank" rel="noreferrer" className="lv-bouton lv-bouton--trait">{cadeaux.libelle}</a>}
          </p>
        </div>
        <div className="lv-plan-cadre">
          <CarteGoogle embedUrl={infos.googleMapsEmbed} adresse={infos.adresse} classe="lv-plan" />
        </div>
      </section>
      {faq.length > 0 && (
        <section className="lv-conteneur lv-page-corps" aria-labelledby="lv-t-faq">
          <h2 className="lv-titre lv-centre" id="lv-t-faq"><Titre texte={t.infos.faqTitre} /></h2>
          <Feston className="lv-feston--espace" />
          <div className="lv-faq">
            {faq.map((q) => (
              <details key={q.question}>
                <summary>{q.question}</summary>
                <p>{q.reponse}</p>
              </details>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

// Pied de page : bleu de grand feu, le nom en grand.
function Pied({ config, t }) {
  const annee = new Date().getFullYear();
  const autres = (config.boutons || []).filter((b) => b.id !== "cadeaux");
  return (
    <footer className="lv-pied">
      <p className="lv-pied__nom">{config.nom}</p>
      {t.pied.legende && <p className="lv-pied__legende">{t.pied.legende}</p>}
      <nav aria-label="Pied de page">
        {pagesDe(config, t).map((p) => <LienInterne key={p.to} to={p.to}>{p.label}</LienInterne>)}
        {autres.map((b) => <a key={b.id} href={b.url} target="_blank" rel="noreferrer">{b.libelle}</a>)}
        {config.reseaux?.instagram && <a href={config.reseaux.instagram} target="_blank" rel="noreferrer">Instagram</a>}
        {config.reseaux?.facebook && <a href={config.reseaux.facebook} target="_blank" rel="noreferrer">Facebook</a>}
        {/* Obligation légale : accessibles depuis chaque page du site. */}
        <a href="/mentions-legales">{t.pied.mentions}</a>
        <a href="/confidentialite">{t.pied.confidentialite}</a>
      </nav>
      <small>© {annee} {config.nom}. {t.pied.droits}</small>
    </footer>
  );
}

// `attente` : les données dont dépend la page sont encore en route (lien
// direct, rechargement). Rien n'est affiché un instant, au lieu de renvoyer
// le visiteur à l'accueil avant de savoir si la page existe.
function PageSi({ actif, attente = false, children }) {
  const { search } = useLocation();
  if (attente) return null;
  return actif ? children : <Navigate to={{ pathname: "/", search }} replace />;
}

function Site({ config, mode, onChangerTheme }) {
  const [lang, setLang] = useState("fr");
  const t = config.contenu?.[lang] || config.contenu?.fr;
  const refNom = useRef(null);
  const [nomVisible, setNomVisible] = useState(true);
  // Les mouvements ne prennent la main qu'une fois le script chargé : sans
  // lui, ou pour qui demande moins d'animations, tout reste visible.
  const [anime, setAnime] = useState(false);
  useEffect(() => { setAnime(!moinsDAnimations()); }, []);
  const { pathname } = useLocation();

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => {
    const el = refNom.current;
    if (!el || typeof IntersectionObserver === "undefined") { setNomVisible(false); return undefined; }
    const obs = new IntersectionObserver((e) => setNomVisible(e[0].isIntersecting), { rootMargin: "-90px 0px 0px 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, [pathname]);

  return (
    <div className="levaisselier" data-anime={anime ? "oui" : "non"}>
      {config.annonce?.texte && (
        <p className="lv-annonce" role="status">
          {config.annonce.lien ? <a href={config.annonce.lien} target="_blank" rel="noreferrer">{config.annonce.texte}</a> : config.annonce.texte}
        </p>
      )}
      <Entete config={config} t={t} lang={lang} setLang={setLang} mode={mode} onChangerTheme={onChangerTheme} nomVisible={nomVisible} />
      <main>
        <Routes>
          <Route path="/" element={<Accueil config={config} t={t} refNom={refNom} />} />
          <Route path="/carte" element={<PageSi actif={capaciteActive(config, "menu")}><Carte t={t} /></PageSi>} />
          <Route path="/cave" element={<PageSi actif={capaciteActive(config, "cave")}><Cave config={config} t={t} /></PageSi>} />
          <Route path="/maison" element={<PageSi actif={capaciteActive(config, "apropos")}><Maison config={config} t={t} /></PageSi>} />
          <Route path="/galerie" element={<PageSi actif={capaciteActive(config, "galerie")}><Galerie config={config} t={t} /></PageSi>} />
          <Route path="/privatiser" element={<PageSi actif={pagePrivatiser(config) === "afficher"} attente={pagePrivatiser(config) === "attendre"}><Privatiser config={config} t={t} /></PageSi>} />
          <Route path="/infos" element={<Infos config={config} t={t} />} />
          <Route path="*" element={<PageSi actif={false} />} />
        </Routes>
      </main>
      <Pied config={config} t={t} />
    </div>
  );
}

export default function LeVaisselierTemplate({ config, mode, onChangerTheme }) {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Site config={config} mode={mode} onChangerTheme={onChangerTheme} />
    </BrowserRouter>
  );
}
