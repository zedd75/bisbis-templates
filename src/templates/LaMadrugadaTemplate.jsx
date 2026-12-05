// DESIGN « RÓTULO PEINT À LA MAIN » (offre Prestige, plusieurs pages,
// bilingue) : une cantina qui s'annonce comme sur la rue, par son enseigne
// peinte au pinceau. Mur de nuit charbon, lettres crème avec leur ombre
// vermillon décalée, aplats jaune chrome et vermillon, bande peinte au bas
// des murs, tableaux de prix en rangées.
//
// Sept pages : accueil (photo du soir plein écran choisie par des
// vignettes), carte, mezcal, maison, galerie, privatiser, infos et
// questions fréquentes. Mêmes données que le modèle Prestige (textes par
// langue, carte à onglets et formules, histoire, galerie, réservation),
// plus les blocs du back-office. Rien de modifiable par le restaurateur
// n'est écrit en dur ici : tout vient de `config`.
import { useEffect, useRef, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import useImageChargee from "../hooks/useImageChargee.js";
import { fondCss } from "../utils/chargementImage.js";
import { lienReservation } from "../utils/reservation.js";
import { capaciteActive } from "../utils/capacites.js";
import { pagePrivatiser } from "../utils/contenus.js";
import { servicesHoraires } from "../utils/horaires.js";
import { modeOppose } from "../utils/theme.js";
import CarteGoogle from "../components/shared/CarteGoogle.jsx";
import LienInterne from "../components/shared/LienInterne.jsx";
import ScrollToTop from "../components/premium/ScrollToTop.jsx";
import "../styles/la-madrugada.css";

const DUREE_PHOTO = 8000;
const telDe = (config) => (config.infos?.telephone || "").replace(/\s/g, "");
const moinsDAnimations = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// Les deux petits signes peints de la maison : l'étoile et la flèche au
// pinceau.
function Etoile() {
  return (
    <svg className="lm-etoile" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M10 0c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10C5.2 9.4 9.4 5.2 10 0z" />
    </svg>
  );
}

function Fleche() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" d="M3.5 12.4c5.6-.5 11-.3 16.4.1M14 6.5c2.2 2 4.2 3.8 6 5.8-1.9 1.9-3.8 3.7-6 5.6" />
    </svg>
  );
}

function IconeLune() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

function IconeSoleil() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
    </svg>
  );
}

function IconeMenu() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M4 7h16M4 12h16M4 17h11" />
    </svg>
  );
}

// Une photo posée depuis le back-office : couleur du mur tant qu'elle n'est
// pas arrivée, puis fondu ; son point de cadrage est respecté.
function Photo({ config, id, className = "" }) {
  const url = useImageChargee(config.images?.[id]);
  return (
    <div
      className={`lm-photo ${className}`}
      data-charge={url ? "oui" : "non"}
      style={{ backgroundImage: fondCss(url), backgroundPosition: config.cadrages?.[id] || undefined }}
      aria-hidden="true"
    />
  );
}

function Langue({ lang, setLang, t }) {
  return (
    <div className="lm-langue" role="group" aria-label={t.nav.langue}>
      {["fr", "en"].map((l) => (
        <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
      ))}
    </div>
  );
}

function BoutonReserver({ config, t, classe = "lm-bouton lm-bouton--cromo", texte, fleche = false }) {
  const reservation = lienReservation(config);
  const tel = telDe(config);
  const contenu = <>{texte || t.nav.reserver}{fleche && <Fleche />}</>;
  if (reservation) return <a href={reservation} target="_blank" rel="noreferrer" className={classe}>{contenu}</a>;
  if (tel) return <a href={`tel:${tel}`} className={classe}>{contenu}</a>;
  return <LienInterne to="/infos" className={classe}>{contenu}</LienInterne>;
}

// Les pages de la navigation : une page n'apparaît que si sa fonctionnalité
// est active pour ce restaurant.
function pagesDe(config, t) {
  return [
    capaciteActive(config, "menu") && { to: "/carte", label: t.nav.carte },
    capaciteActive(config, "cave") && { to: "/mezcal", label: t.nav.cave },
    capaciteActive(config, "apropos") && { to: "/maison", label: t.nav.maison },
    capaciteActive(config, "galerie") && (config.galerieSections || []).length > 0 && { to: "/galerie", label: t.nav.galerie },
    capaciteActive(config, "privatisation") && config.privatisation && { to: "/privatiser", label: t.nav.privatiser },
    { to: "/infos", label: t.nav.infos },
  ].filter(Boolean);
}

function Entete({ config, t, lang, setLang, mode, onChangerTheme, rotuloVisible }) {
  const { pathname } = useLocation();
  const [ouvert, setOuvert] = useState(false);
  useEffect(() => setOuvert(false), [pathname]);
  const vise = modeOppose(mode);
  const pages = pagesDe(config, t);
  // Sur l'accueil, le petit nom attend que la grande enseigne sorte de
  // l'écran : jamais deux fois le nom dans le même regard.
  const nomCache = pathname === "/" && rotuloVisible;
  return (
    <header className="lm-entete" data-ouvert={ouvert ? "oui" : "non"}>
      <div className="lm-entete__barre">
        <button className="lm-icone lm-entete__menu" type="button" aria-expanded={ouvert} aria-controls="lm-nav" aria-label={ouvert ? t.nav.fermer : t.nav.menu} onClick={() => setOuvert(!ouvert)}>
          <IconeMenu />
        </button>
        <nav id="lm-nav" className="lm-nav" aria-label="Navigation principale">
          {pages.map((p) => (
            <LienInterne key={p.to} to={p.to} aria-current={pathname === p.to ? "page" : undefined}>{p.label}</LienInterne>
          ))}
          <div className="lm-nav__bas">
            <BoutonReserver config={config} t={t} texte={t.nav.reserverTable} />
            {capaciteActive(config, "bilingue") && <Langue lang={lang} setLang={setLang} t={t} />}
          </div>
        </nav>
        <LienInterne to="/" className="lm-entete__nom" data-cache={nomCache ? "oui" : "non"} aria-label={config.nom}>
          {config.logo ? <img src={config.logo} alt="" /> : config.nom}
        </LienInterne>
        <div className="lm-entete__outils">
          {capaciteActive(config, "bilingue") && <Langue lang={lang} setLang={setLang} t={t} />}
          {config.sections?.theme && (
            <button type="button" className="lm-icone" onClick={() => onChangerTheme(vise)}
              aria-label={vise === "sombre" ? t.nav.nuit : t.nav.jour}>
              {vise === "sombre" ? <IconeLune /> : <IconeSoleil />}
            </button>
          )}
          <BoutonReserver config={config} t={t} classe="lm-bouton lm-bouton--cromo lm-entete__reserver" />
        </div>
      </div>
    </header>
  );
}

// Le rótulo : la photo du soir en plein écran, le nom peint par-dessus, et
// la série de vignettes en bas, qui choisit la photo. Une nouvelle photo
// toutes les huit secondes pile (minuterie), le trait jaune de la vignette
// montre le temps qui passe ; survol ou clavier : pause, et la photo reprend
// là où elle en était. Moins d'animations : rien n'avance seul.
function Rotulo({ config, t, refNom }) {
  const legendes = t.carrousel?.legendes || [];
  const ids = [1, 2, 3, 4, 5].map((n) => `carrousel${n}`).filter((id, k) => config.images?.[id] || legendes[k]);
  const [i, setI] = useState(0);
  const [tour, setTour] = useState(0);
  const enPause = useRef(false);
  const reste = useRef(DUREE_PHOTO);
  const depart = useRef(0);
  const minuterie = useRef(null);
  const n = ids.length;

  const montrer = (k) => {
    setI(((k % n) + n) % n);
    reste.current = DUREE_PHOTO;
    setTour((x) => x + 1);
  };

  useEffect(() => {
    clearTimeout(minuterie.current);
    if (n < 2 || moinsDAnimations() || enPause.current) return undefined;
    depart.current = performance.now();
    minuterie.current = setTimeout(() => montrer(i + 1), reste.current);
    return () => clearTimeout(minuterie.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, tour, n]);

  const pause = () => {
    if (enPause.current) return;
    enPause.current = true;
    clearTimeout(minuterie.current);
    reste.current = Math.max(0, reste.current - (performance.now() - depart.current));
  };
  const reprise = () => {
    if (!enPause.current) return;
    enPause.current = false;
    setTour((x) => x + 1);
  };
  const legende = (k) => legendes[Number(ids[k]?.slice(-1)) - 1];

  return (
    <section
      className="lm-rotulo"
      aria-roledescription="carrousel"
      aria-label={t.carrousel.titre}
      onMouseEnter={pause}
      onMouseLeave={reprise}
      onFocus={pause}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) reprise(); }}
    >
      <div className="lm-rotulo__fonds">
        {ids.map((id, k) => <Photo key={id} config={config} id={id} className={`lm-rotulo__fond${k === i ? " active" : ""}`} />)}
      </div>
      <div className="lm-rotulo__centre">
        {t.hero.surtitre && <p className="lm-rotulo__la">{t.hero.surtitre}</p>}
        <h1 ref={refNom} className="lm-peint">{t.hero.titre || config.nom}</h1>
        {t.hero.label && <p className="lm-rotulo__lieu"><Etoile />{t.hero.label}<Etoile /></p>}
        <p className="lm-rotulo__actions">
          <BoutonReserver config={config} t={t} texte={t.nav.reserverTable} fleche />
          {capaciteActive(config, "menu") && <LienInterne to="/carte" className="lm-bouton lm-bouton--trait">{t.hero.voirCarte}</LienInterne>}
        </p>
      </div>
      {n > 0 && legende(i) && (
        <p className="lm-rotulo__legende" aria-live="polite"><strong>{i + 1} / {n}</strong>{legende(i)}</p>
      )}
      {n > 1 && (
        <div className="lm-vignettes" role="group" aria-label={t.carrousel.choisir}>
          {ids.map((id, k) => (
            <button key={id} type="button" className="lm-vignette" aria-current={k === i} aria-label={legende(k) || `${k + 1} / ${n}`} onClick={() => montrer(k)}>
              <Photo config={config} id={id} />
              <span className="lm-vignette__temps" aria-hidden="true">
                {k === i && <span key={`${i}-${tour}`} className={moinsDAnimations() ? "" : "court"} />}
              </span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

function Horaires({ horaires }) {
  return (
    <ul className="lm-horaires">
      {horaires.map((h) => {
        const services = servicesHoraires(h.heures);
        const ferme = /ferm|closed/i.test(h.heures || "");
        return (
          <li key={h.jour}>
            <span className="lm-horaires__jour">{h.jour}</span>
            <span className={`lm-horaires__heures${ferme ? " lm-ferme" : ""}`}>
              {services.length ? services.map((s, k) => <span key={k}>{s}</span>) : h.heures}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

// ---------- L'accueil et ses mouvements ----------
// Tous les mouvements partent d'un état déjà lisible : la page ne cache
// rien tant que le script n'a pas pris la main (`data-anime` sur le site),
// et rien ne bouge pour qui demande moins d'animations.

// Marque un élément « vu » la première fois qu'il entre à l'écran.
function useVu(seuil = 0.2) {
  const ref = useRef(null);
  const [vu, setVu] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") { setVu(true); return undefined; }
    const obs = new IntersectionObserver((e) => {
      if (e[0].isIntersecting) { setVu(true); obs.disconnect(); }
    }, { threshold: seuil });
    obs.observe(el);
    return () => obs.disconnect();
  }, [seuil]);
  return [ref, vu];
}

// Avancée d'un élément dans l'écran, de 0 (il entre par le bas) à 1 (il
// sort par le haut), posée en variable CSS `--lm-p` : la photo qui monte
// par-dessus le titre, l'enseigne qui se redresse. Une seule écoute du
// défilement par élément, limitée à une image par rafraîchissement.
function useProgression() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || moinsDAnimations()) return undefined;
    let image = 0;
    const calculer = () => {
      image = 0;
      const r = el.getBoundingClientRect();
      const h = window.innerHeight || 1;
      const p = Math.min(1, Math.max(0, (h - r.top) / (h + r.height)));
      el.style.setProperty("--lm-p", p.toFixed(3));
    };
    const demander = () => { if (!image) image = requestAnimationFrame(calculer); };
    calculer();
    window.addEventListener("scroll", demander, { passive: true });
    window.addEventListener("resize", demander);
    return () => {
      window.removeEventListener("scroll", demander);
      window.removeEventListener("resize", demander);
      cancelAnimationFrame(image);
    };
  }, []);
  return ref;
}

// Le rideau d'ouverture : un mur vermillon où le nom se peint, puis qui se
// lève sur la photo du soir. Une fois par visite, jamais pour qui demande
// moins d'animations ; un clic le lève tout de suite.
function Rideau({ nom }) {
  const [etat, setEtat] = useState(() => {
    if (typeof window === "undefined" || moinsDAnimations()) return "fini";
    try { return sessionStorage.getItem("lm-rideau") ? "fini" : "baisse"; } catch { return "fini"; }
  });
  useEffect(() => {
    if (etat !== "baisse") return undefined;
    try { sessionStorage.setItem("lm-rideau", "1"); } catch { /* navigation privée : tant pis */ }
    const lever = setTimeout(() => setEtat("leve"), 1500);
    return () => clearTimeout(lever);
  }, [etat]);
  useEffect(() => {
    if (etat !== "leve") return undefined;
    const fin = setTimeout(() => setEtat("fini"), 900);
    return () => clearTimeout(fin);
  }, [etat]);
  if (etat === "fini") return null;
  return (
    <div className="lm-rideau" data-etat={etat} aria-hidden="true" onClick={() => setEtat("leve")}>
      <p className="lm-rideau__nom">{nom}</p>
      <span className="lm-rideau__pinceau" />
    </div>
  );
}

// « des [[tortillas]] » : les mots entre crochets sont surlignés au pinceau,
// un trait jaune qui se peint derrière eux quand la phrase entre à l'écran.
function Surligne({ texte }) {
  return String(texte || "").split(/(\[\[.+?\]\])/).map((morceau, k) =>
    morceau.startsWith("[[")
      ? <mark key={k} className="lm-surligne" style={{ "--lm-rang": k }}>{morceau.slice(2, -2)}</mark>
      : morceau
  );
}

function Accroche({ config, t }) {
  const [ref, vu] = useVu(0.35);
  return (
    <section className="lm-accroche" aria-label={config.nom} ref={ref} data-vu={vu ? "oui" : "non"}>
      <div className="lm-conteneur">
        <p className="lm-accroche__texte"><Surligne texte={t.intro.accroche} /></p>
        <p className="lm-actions lm-centre">
          <BoutonReserver config={config} t={t} classe="lm-bouton lm-bouton--charbon" texte={t.intro.reserver} fleche />
          {capaciteActive(config, "privatisation") && config.privatisation
            ? <LienInterne to="/privatiser" className="lm-lien-souligne">{t.intro.privatiser}</LienInterne>
            : capaciteActive(config, "apropos") && <LienInterne to="/maison" className="lm-lien-souligne">{t.intro.histoire}</LienInterne>}
        </p>
      </div>
    </section>
  );
}

// Le ruban : les horaires et quelques phrases, peints sur une bande de
// travers qui défile sans fin (deux copies, la seconde invisible aux
// lecteurs d'écran).
function Ruban({ config, t }) {
  const horaires = (Array.isArray(config.infos?.horaires) ? config.infos.horaires : [])
    .filter((h) => !/ferm|closed/i.test(h.heures || ""))
    .map((h) => `${h.jour} ${servicesHoraires(h.heures)[0] || h.heures}`);
  const elements = [...horaires, ...(t.ruban || [])];
  if (!elements.length) return null;
  const suite = (cache) => (
    <div className="lm-ruban__suite" aria-hidden={cache || undefined}>
      {elements.map((e, k) => <span key={k}>{e}<Etoile /></span>)}
    </div>
  );
  return (
    <div className="lm-ruban" role="marquee" aria-label={elements.join(", ")}>
      <div className="lm-ruban__piste">{suite(false)}{suite(true)}</div>
    </div>
  );
}

// Le tampon rond qui tourne lentement : une phrase écrite en cercle, répétée
// autant de fois qu'elle tient, puis étirée pour faire le tour exact
// (textLength : la couture ne se voit pas).
function Tampon({ texte, id }) {
  return (
    <svg className="lm-tampon" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <defs><path id={`lm-cercle-${id}`} d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" /></defs>
      <circle cx="60" cy="60" r="58" className="lm-tampon__fond" />
      <text><textPath href={`#lm-cercle-${id}`} textLength="274" lengthAdjust="spacing">{texte.repeat(Math.max(1, Math.floor(34 / texte.length)))}</textPath></text>
      <path className="lm-tampon__etoile" d="M60 44c.8 7.2 6.8 13.2 14 14-7.2.8-13.2 6.8-14 14-.8-7.2-6.8-13.2-14-14 7.2-.8 13.2-6.8 14-14z" />
    </svg>
  );
}

// L'enseigne en tôle peinte, clouée de travers : elle se redresse un peu en
// entrant à l'écran, le tampon tourne dans un coin.
function Enseigne({ titre, textes, tampon, id, children }) {
  const ref = useProgression();
  const [refVu, vu] = useVu(0.15);
  return (
    <div className="lm-enseigne-tole" ref={(el) => { ref.current = el; refVu.current = el; }} data-vu={vu ? "oui" : "non"}>
      <span className="lm-rivet" /><span className="lm-rivet" /><span className="lm-rivet" /><span className="lm-rivet" />
      {titre && <h3 className="lm-peint">{titre}</h3>}
      {(textes || []).map((p) => <p key={p}>{p}</p>)}
      {children}
      {tampon && <Tampon texte={tampon} id={id} />}
    </div>
  );
}

// Un chapitre : un mur d'une couleur, le titre géant en deux lignes, la
// photo qui monte par-dessus en devenant nette, puis l'enseigne.
function Chapitre({ config, c, children, enseigne }) {
  const refPhoto = useProgression();
  const [refTitre, vu] = useVu(0.3);
  return (
    <section className={`lm-chapitre lm-chapitre--${c.couleur}`} aria-labelledby={`lm-t-${c.id}`}>
      <div className="lm-chapitre__scene">
        <h2 className="lm-chapitre__titre lm-peint" id={`lm-t-${c.id}`} ref={refTitre} data-vu={vu ? "oui" : "non"}>
          {c.titre.map((l) => <span key={l}>{l}</span>)}
        </h2>
        <div className="lm-chapitre__cadre" ref={refPhoto}>
          <Photo config={config} id={c.photo} className="lm-chapitre__photo" />
        </div>
      </div>
      <div className="lm-conteneur lm-chapitre__suite">
        {enseigne}
        {children}
      </div>
    </section>
  );
}

// La bande de photos : les photos de la galerie (ou, à défaut, celles de
// l'accueil) collées de travers comme des affiches, qui défilent sans fin.
function BandePhotos({ config, t }) {
  const galerie = (config.galerieSections || []).flatMap((s) => s.photos.map((p) => ({ url: p.url, texte: p.texte || s.nom })));
  const repli = [1, 2, 3, 4, 5].map((n) => config.images?.[`carrousel${n}`]).filter(Boolean).map((url) => ({ url, texte: "" }));
  const photos = (galerie.length ? galerie : repli).slice(0, 10);
  if (photos.length < 3) return null;
  const suite = (cache) => (
    <ul className="lm-bande-photos__suite" aria-hidden={cache || undefined}>
      {photos.map((p, k) => <li key={k}><img src={p.url} alt={cache ? "" : p.texte} loading="lazy" /></li>)}
    </ul>
  );
  return (
    <section className="lm-bande-photos" aria-label={t.bandePhotos.titre}>
      <div className="lm-bande-photos__piste">{suite(false)}{suite(true)}</div>
      {capaciteActive(config, "galerie") && (config.galerieSections || []).length > 0 && (
        <p className="lm-actions lm-centre"><LienInterne to="/galerie" className="lm-bouton lm-bouton--charbon">{t.bandePhotos.bouton}<Fleche /></LienInterne></p>
      )}
    </section>
  );
}

function Accueil({ config, t, refNom }) {
  const presse = config.presse || [];
  const avis = (config.avis?.items || []).filter((a) => a.texte);
  const cuvees = config.cuvees || [];
  const horaires = Array.isArray(config.infos?.horaires) ? config.infos.horaires : [];
  const citations = (presse.length ? presse.map((c) => ({ texte: c.citation, nom: c.source })) : avis).slice(0, 3);
  const chapitres = (t.chapitres || []).filter((c) => c.id !== "comptoir" || capaciteActive(config, "cave"));
  const privatiser = capaciteActive(config, "privatisation") && config.privatisation;

  const suiteDe = (c) => {
    if (c.id === "comal") return (
      <>
        <div className="lm-vedettes">
          {t.vedettes.plats.map((p, k) => (
            <article className="lm-vedette" key={p.nom} style={{ "--lm-rang": k }}>
              <Photo config={config} id={`saison${k + 1}`} className="lm-vedette__photo" />
              <div className="lm-vedette__etiquette">
                <h3>{p.nom}</h3>
                {p.prix && <span className="lm-vedette__prix">{p.prix}</span>}
                <p>{p.texte}</p>
              </div>
            </article>
          ))}
        </div>
        {capaciteActive(config, "menu") && (
          <p className="lm-actions lm-centre"><LienInterne to="/carte" className="lm-bouton lm-bouton--cromo">{t.vedettes.bouton}<Fleche /></LienInterne></p>
        )}
      </>
    );
    if (c.id === "comptoir") return (
      <p className="lm-actions lm-centre"><LienInterne to="/mezcal" className="lm-bouton lm-bouton--charbon">{t.caveAccueil.bouton}<Fleche /></LienInterne></p>
    );
    if (c.id === "piste" && horaires.length > 0) return (
      <div className="lm-panneau lm-panneau--piste" data-etiquette={t.horaires.etiquette}>
        <h3 className="lm-peint">{t.horaires.titre}</h3>
        <Horaires horaires={horaires} />
      </div>
    );
    return null;
  };

  return (
    <>
      <Rideau nom={config.nom} />
      <Rotulo config={config} t={t} refNom={refNom} />
      <Accroche config={config} t={t} />
      <Ruban config={config} t={t} />

      {chapitres.map((c) => (
        <Chapitre key={c.id} config={config} c={c}
          enseigne={
            <Enseigne titre={c.enseigne} textes={c.textes} tampon={c.tampon} id={c.id}>
              {c.id === "comptoir" && cuvees.length > 0 && (
                <ul className="lm-tableau" aria-label={t.cave.cuveesTitre}>
                  {cuvees.map((v) => (
                    <li key={v.nom}>
                      {v.millesime && <span className="lm-tableau__an">{v.millesime}</span>}
                      <span className="lm-tableau__nom">{v.nom}{v.region && <small>{v.region}</small>}</span>
                      {v.prix && <span className="lm-tableau__prix">{v.prix}</span>}
                    </li>
                  ))}
                </ul>
              )}
            </Enseigne>
          }>
          {suiteDe(c)}
        </Chapitre>
      ))}

      <BandePhotos config={config} t={t} />

      {citations.length > 0 && (
        <section className="lm-section lm-conteneur lm-presse lm-presse--accueil" aria-label={presse.length ? t.presseTitre : t.avisTitre}>
          {citations.map((c, k) => (
            <blockquote key={k}>
              <p>{c.texte}</p>
              {c.nom && <cite>{c.nom}</cite>}
            </blockquote>
          ))}
        </section>
      )}

      {privatiser && (
        <section className="lm-appel" aria-labelledby="lm-t-appel">
          <div className="lm-conteneur lm-appel__grille">
            <div>
              <h2 className="lm-peint" id="lm-t-appel">{t.privatiserAppel.titre}</h2>
              <p>{t.privatiserAppel.texte}</p>
              <p className="lm-actions">
                <LienInterne to="/privatiser" className="lm-bouton lm-bouton--cromo">{t.privatiserAppel.bouton}<Fleche /></LienInterne>
              </p>
            </div>
            <LienInterne to="/privatiser" className="lm-appel__badge" aria-label={t.privatiserAppel.bouton}>
              <Tampon texte={t.privatiserAppel.badge} id="appel" />
            </LienInterne>
          </div>
        </section>
      )}

      <section className="lm-bande lm-section lm-reserver" aria-labelledby="lm-t-reserver">
        <div className="lm-conteneur">
          <h2 className="lm-peint" id="lm-t-reserver">{t.reserverBande.titre}</h2>
          <p>{t.reserverBande.texte}</p>
          <p className="lm-actions lm-centre">
            <BoutonReserver config={config} t={t} classe="lm-bouton lm-bouton--charbon" texte={t.nav.reserverTable} fleche />
          </p>
        </div>
      </section>
    </>
  );
}

function TitrePage({ titre, chapo }) {
  return (
    <header className="lm-titre-page lm-conteneur">
      <h1 className="lm-peint">{titre}</h1>
      <div className="lm-regle" aria-hidden="true"><Etoile /></div>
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
  // Arrivée par un lien vers un onglet (« Toute la carte des agaves ») : on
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
      <section className="lm-conteneur lm-page-corps" aria-label={carte.titre}>
        {formules.length > 0 && (
          <>
            <div className="lm-formules">
              {formules.map((f) => <div key={f.nom}><span>{f.nom}</span><strong>{f.prix}</strong></div>)}
            </div>
            {carte.formules.note && <p className="lm-formules__note">{carte.formules.note}</p>}
          </>
        )}
        {onglets.length > 1 && (
          <div className="lm-onglets" role="tablist" aria-label={carte.titre} ref={refOnglets}>
            {onglets.map((o) => (
              <button key={o.id} type="button" role="tab" aria-selected={o.id === onglet?.id} onClick={() => setActif(o.id)}>{o.nom}</button>
            ))}
          </div>
        )}
        {!onglet && <p className="lm-note">{carte.carteVide}</p>}
        {onglet?.note && <p className="lm-note">{onglet.note}</p>}
        <div className="lm-categories">
          {(onglet?.categories || []).map((c) => (
            <div className="lm-categorie" key={c.nom}>
              <h3>{c.nom}</h3>
              <ul>
                {(c.plats || []).filter((p) => p.nom).map((p) => (
                  <li className="lm-plat" key={p.nom}>
                    <span className="lm-plat__nom">{p.nom}</span>
                    {p.prix && <span className="lm-plat__prix">{p.prix}</span>}
                    {p.desc && <p className="lm-plat__desc">{p.desc}</p>}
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

function Mezcal({ config, t }) {
  const cuvees = config.cuvees || [];
  const agaves = (t.carte?.onglets || []).find((o) => /mezcal|agave/i.test(o.nom));
  const gestes = t.cave.gestes || [];
  return (
    <>
      <TitrePage titre={t.cave.titre} chapo={t.cave.chapo} />
      <section className="lm-conteneur lm-page-corps">
        <div className="lm-mezcal-photos">
          <Photo config={config} id="cave2" className="lm-mezcal-photos__grande" />
          <Photo config={config} id="cave3" className="lm-mezcal-photos__petite" />
        </div>
        {cuvees.length > 0 && (
          <>
            <h2 className="lm-peint lm-titre lm-titre--espace">{t.cave.cuveesTitre}</h2>
            <div className="lm-moment">
              {cuvees.map((c) => (
                <article className="lm-bouteille" key={c.nom}>
                  {c.millesime && <span className="lm-bouteille__an">{c.millesime}</span>}
                  <h3>{c.nom}</h3>
                  {c.region && <p>{c.region}</p>}
                  {c.prix && <strong>{c.prix}</strong>}
                </article>
              ))}
            </div>
          </>
        )}
        {gestes.length > 0 && (
          <div className="lm-gestes">
            <h2 className="lm-peint">{t.cave.gestesTitre}</h2>
            <ol>
              {gestes.map((g) => <li key={g.titre}><div><strong>{g.titre}</strong><span>{g.texte}</span></div></li>)}
            </ol>
          </div>
        )}
        {agaves && capaciteActive(config, "menu") && (
          <p className="lm-actions lm-centre"><LienInterne to={`/carte#${agaves.id}`} className="lm-bouton lm-bouton--trait">{t.cave.toutesLesVins}</LienInterne></p>
        )}
      </section>
    </>
  );
}

function Maison({ config, t }) {
  const h = t.histoire;
  return (
    <>
      <TitrePage titre={h.titre} chapo={h.chapo} />
      <section className="lm-conteneur lm-page-corps">
        {(h.blocs || []).slice(0, 2).map((b, k) => (
          <div key={k} className={`lm-histoire${k % 2 ? " lm-histoire--inverse" : ""}`}>
            <Photo config={config} id={`maison${k + 1}`} className="lm-histoire__photo" />
            <div>
              <h2 className="lm-peint">{b.titre}</h2>
              {String(b.texte || "").split(/\n+/).map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
        ))}
        {(h.devise || []).length > 0 && (
          <p className="lm-enseigne">
            {h.devise.map((ligne) => <span key={ligne} className="lm-peint">{ligne}</span>)}
            {h.deviseTraduction && <small>{h.deviseTraduction}</small>}
          </p>
        )}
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
      <section className="lm-conteneur lm-page-corps">
        {sections.length > 1 && (
          <div className="lm-filtres" role="group" aria-label={t.galerie.titre}>
            <button type="button" aria-pressed={!filtre} onClick={() => setFiltre(null)}>{t.galerie.tout}</button>
            {sections.map((s) => (
              <button key={s.id} type="button" aria-pressed={filtre === s.id} onClick={() => setFiltre(s.id)}>{s.nom}</button>
            ))}
          </div>
        )}
        <ul className="lm-galerie">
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
      <section className="lm-conteneur lm-page-corps">
        <div className="lm-salons">
          {p.salons.map((s, k) => (
            <article className="lm-salon" key={s.nom}>
              <Photo config={config} id={`prive${k + 1}`} className="lm-salon__photo" />
              <h2 className="lm-peint">{s.nom}</h2>
              {s.capacite && <p className="lm-salon__capacite">{s.capacite}</p>}
              {s.texte && <p>{s.texte}</p>}
            </article>
          ))}
        </div>
        <div className="lm-devis">
          <h2 className="lm-peint">{t.privatiser.devisTitre}</h2>
          <p>{t.privatiser.devisTexte}</p>
          {email ? (
            <a href={`mailto:${email}?subject=${encodeURIComponent(t.privatiser.devisSujet)}`} className="lm-bouton lm-bouton--cromo">{t.privatiser.devisBouton}<Fleche /></a>
          ) : (
            <BoutonReserver config={config} t={t} texte={t.infos.appeler} fleche />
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
      <section className="lm-conteneur lm-infos">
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
          <p className="lm-actions">
            <BoutonReserver config={config} t={t} texte={t.nav.reserverTable} fleche />
            {cadeaux && <a href={cadeaux.url} target="_blank" rel="noreferrer" className="lm-bouton lm-bouton--trait">{cadeaux.libelle}</a>}
          </p>
        </div>
        <CarteGoogle embedUrl={infos.googleMapsEmbed} adresse={infos.adresse} classe="lm-plan" />
      </section>
      {faq.length > 0 && (
        <section className="lm-conteneur lm-page-corps" aria-labelledby="lm-t-faq">
          <h2 className="lm-peint lm-titre lm-centre lm-titre--espace" id="lm-t-faq">{t.infos.faqTitre}</h2>
          <div className="lm-faq">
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

function Pied({ config, t }) {
  const annee = new Date().getFullYear();
  const autres = (config.boutons || []).filter((b) => b.id !== "cadeaux");
  return (
    <footer className="lm-pied">
      <p className="lm-pied__nom">{config.nom}</p>
      {t.hero.label && <p className="lm-pied__label">{t.hero.label}</p>}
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
  const [rotuloVisible, setRotuloVisible] = useState(true);
  // Les mouvements ne prennent la main qu'une fois le script chargé : sans
  // lui, ou pour qui demande moins d'animations, tout reste visible.
  const [anime, setAnime] = useState(false);
  useEffect(() => { setAnime(!moinsDAnimations()); }, []);
  const { pathname } = useLocation();

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => {
    const el = refNom.current;
    if (!el || typeof IntersectionObserver === "undefined") { setRotuloVisible(false); return undefined; }
    const obs = new IntersectionObserver((e) => setRotuloVisible(e[0].isIntersecting), { rootMargin: "-90px 0px 0px 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, [pathname]);

  return (
    <div className="madrugada" data-anime={anime ? "oui" : "non"}>
      {config.annonce?.texte && (
        <p className="lm-annonce" role="status">
          {config.annonce.lien ? <a href={config.annonce.lien} target="_blank" rel="noreferrer">{config.annonce.texte}</a> : config.annonce.texte}
        </p>
      )}
      <Entete config={config} t={t} lang={lang} setLang={setLang} mode={mode} onChangerTheme={onChangerTheme} rotuloVisible={rotuloVisible} />
      <main>
        <Routes>
          <Route path="/" element={<Accueil config={config} t={t} refNom={refNom} />} />
          <Route path="/carte" element={<PageSi actif={capaciteActive(config, "menu")}><Carte t={t} /></PageSi>} />
          <Route path="/mezcal" element={<PageSi actif={capaciteActive(config, "cave")}><Mezcal config={config} t={t} /></PageSi>} />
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

export default function LaMadrugadaTemplate({ config, mode, onChangerTheme }) {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Site config={config} mode={mode} onChangerTheme={onChangerTheme} />
    </BrowserRouter>
  );
}
