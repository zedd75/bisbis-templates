// DESIGN « ÉTIQUETTE DE GRAND VIN » (offre Prestige, plusieurs pages,
// bilingue) : une maison de cuisine et de cave racontée comme l'étiquette
// d'un grand vin. Le nom gravé et centré entre deux filets dorés, beaucoup
// de blanc, un vert bouteille pour les panneaux.
//
// Sept pages : accueil (carrousel d'assiettes), carte, cave, maison,
// galerie, privatiser, infos et questions fréquentes. Mêmes données que le
// modèle Prestige (textes par langue, carte à onglets et menus, histoire,
// galerie, réservation), plus les blocs du back-office. Rien de modifiable
// par le restaurateur n'est écrit en dur ici : tout vient de `config`.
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
import "../styles/clos-vermeil.css";

const DUREE_PHOTO = 8000;
const telDe = (config) => (config.infos?.telephone || "").replace(/\s/g, "");
const moinsDAnimations = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function Filet({ style }) {
  return <div className="cv-filet" aria-hidden="true" style={style} />;
}

function Fleche({ sens }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={sens === "prec" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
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
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2v2.5M12 19.5V22M4.2 4.2 6 6M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8 6 18M18 6l1.8-1.8" />
    </svg>
  );
}

function IconeMenu() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" focusable="false">
      <path d="M3 7h18M3 12h18M3 17h18" />
    </svg>
  );
}

// Une photo posée depuis le back-office : couleur de fond tant qu'elle
// n'est pas arrivée, puis fondu ; son point de cadrage est respecté.
function Photo({ config, id, className = "", children }) {
  const url = useImageChargee(config.images?.[id]);
  return (
    <div
      className={`cv-photo ${className}`}
      data-charge={url ? "oui" : "non"}
      style={{ backgroundImage: fondCss(url), backgroundPosition: config.cadrages?.[id] || undefined }}
      aria-hidden="true"
    >
      {children}
    </div>
  );
}

function Langue({ lang, setLang, t }) {
  return (
    <div className="cv-langue" role="group" aria-label={t.nav.langue}>
      {["fr", "en"].map((l) => (
        <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
      ))}
    </div>
  );
}

function BoutonReserver({ config, t, classe = "cv-bouton cv-bouton--plein", texte }) {
  const reservation = lienReservation(config);
  const tel = telDe(config);
  if (reservation) return <a href={reservation} target="_blank" rel="noreferrer" className={classe}>{texte || t.nav.reserver}</a>;
  if (tel) return <a href={`tel:${tel}`} className={classe}>{texte || t.nav.reserver}</a>;
  return <LienInterne to="/infos" className={classe}>{texte || t.nav.reserver}</LienInterne>;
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

function Entete({ config, t, lang, setLang, mode, onChangerTheme, etiquetteVisible }) {
  const { pathname } = useLocation();
  const [ouvert, setOuvert] = useState(false);
  useEffect(() => setOuvert(false), [pathname]);
  const vise = modeOppose(mode);
  const pages = pagesDe(config, t);
  // Sur l'accueil, le petit nom attend que la grande étiquette sorte de
  // l'écran : jamais deux fois le nom dans le même regard.
  const nomCache = pathname === "/" && etiquetteVisible;
  return (
    <header className="cv-entete" data-ouvert={ouvert ? "oui" : "non"}>
      <div className="cv-entete__haut">
        <button className="cv-menu-bouton" type="button" aria-expanded={ouvert} aria-controls="cv-nav" onClick={() => setOuvert(!ouvert)}>
          <IconeMenu />{ouvert ? t.nav.fermer : t.nav.menu}
        </button>
        <LienInterne to="/" className="cv-entete__nom" data-cache={nomCache ? "oui" : "non"} aria-label={config.nom}>
          {config.logo ? <img src={config.logo} alt="" /> : config.nom}
        </LienInterne>
        <div className="cv-entete__outils">
          {capaciteActive(config, "bilingue") && <Langue lang={lang} setLang={setLang} t={t} />}
          {config.sections?.theme && (
            <button type="button" className="cv-bascule" onClick={() => onChangerTheme(vise)}
              aria-label={vise === "sombre" ? "Passer en mode sombre" : "Passer en mode clair"}>
              {vise === "sombre" ? <IconeLune /> : <IconeSoleil />}
            </button>
          )}
          <BoutonReserver config={config} t={t} />
        </div>
      </div>
      <nav id="cv-nav" aria-label="Navigation principale">
        {pages.map((p) => (
          <LienInterne key={p.to} to={p.to} aria-current={pathname === p.to ? "page" : undefined}>{p.label}</LienInterne>
        ))}
        <div className="cv-nav-mobile">
          {capaciteActive(config, "bilingue") && <Langue lang={lang} setLang={setLang} t={t} />}
          <BoutonReserver config={config} t={t} texte={t.nav.reserverTable} />
        </div>
      </nav>
    </header>
  );
}

// Carrousel : une assiette à la fois, fondu lent, une nouvelle photo toutes
// les huit secondes pile (minuterie) ; le filet doré montre le temps qui
// passe. Survol ou clavier : pause, et la photo reprend là où elle en était.
// Moins d'animations : il n'avance jamais seul.
function Carrousel({ config, t }) {
  const legendes = t.carrousel?.legendes || [];
  const ids = [1, 2, 3, 4, 5].map((n) => `carrousel${n}`).filter((id, i) => config.images?.[id] || legendes[i]);
  const [i, setI] = useState(0);
  const [tour, setTour] = useState(0);
  const enPause = useRef(false);
  const reste = useRef(DUREE_PHOTO);
  const depart = useRef(0);
  const minuterie = useRef(null);
  const n = ids.length;

  // Chaque clic compte, même rapprochés : on part de la position la plus
  // récente, pas de celle du dernier affichage.
  const aller = (pas) => {
    setI((x) => (((x + pas) % n) + n) % n);
    reste.current = DUREE_PHOTO;
    setTour((x) => x + 1);
  };

  useEffect(() => {
    clearTimeout(minuterie.current);
    if (n < 2 || moinsDAnimations() || enPause.current) return undefined;
    depart.current = performance.now();
    minuterie.current = setTimeout(() => aller(1), reste.current);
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

  if (n === 0) return null;
  return (
    <section
      className="cv-carrousel"
      aria-roledescription="carrousel"
      aria-label={t.carrousel.titre}
      onMouseEnter={pause}
      onMouseLeave={reprise}
      onFocus={pause}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) reprise(); }}
    >
      <div className="cv-carrousel__vues">
        {ids.map((id, k) => (
          <Photo key={id} config={config} id={id} className={`cv-carrousel__vue${k === i ? " active" : ""}`} />
        ))}
        {n > 1 && (
          <>
            <button type="button" className="cv-carrousel__fleche cv-carrousel__fleche--prec" aria-label={t.carrousel.precedente} onClick={() => aller(-1)}><Fleche sens="prec" /></button>
            <button type="button" className="cv-carrousel__fleche cv-carrousel__fleche--suiv" aria-label={t.carrousel.suivante} onClick={() => aller(1)}><Fleche sens="suiv" /></button>
            <div className="cv-carrousel__temps" aria-hidden="true">
              <span key={`${i}-${tour}`} className={moinsDAnimations() ? "" : "court"} />
            </div>
          </>
        )}
      </div>
      <p className="cv-carrousel__legende" aria-live="polite">
        <span className="cv-caps cv-carrousel__numero">N° {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
        {legendes[ids[i] ? Number(ids[i].slice(-1)) - 1 : 0] && <span className="cv-carrousel__plat">{legendes[Number(ids[i].slice(-1)) - 1]}</span>}
      </p>
    </section>
  );
}

function Accueil({ config, t, refEtiquette }) {
  const presse = config.presse || [];
  const avis = (config.avis?.items || []).filter((a) => a.texte);
  return (
    <>
      <section className="cv-etiquette" aria-label="Accueil">
        <Filet />
        <h1 ref={refEtiquette}>{t.hero.titre || config.nom}</h1>
        <Filet />
        {t.hero.label && <p className="cv-etiquette__appellation">{t.hero.label}</p>}
        {t.hero.sousTitre && <p className="cv-etiquette__accroche">{t.hero.sousTitre}</p>}
      </section>
      <Carrousel config={config} t={t} />

      <section className="cv-section cv-conteneur cv-intro" aria-labelledby="cv-t-intro">
        <h2 id="cv-t-intro">{t.intro.titre}</h2>
        <div>
          {t.intro.textes.map((p) => <p key={p}>{p}</p>)}
          <ul className="cv-chiffres">
            {t.intro.chiffres.map((c) => <li key={c.legende}><strong>{c.valeur}</strong><span>{c.legende}</span></li>)}
          </ul>
        </div>
      </section>

      <section className="cv-section cv-conteneur cv-section--suite" aria-labelledby="cv-t-saison">
        <h2 className="cv-titre cv-centre" id="cv-t-saison">{t.saison.titre}</h2>
        <Filet style={{ marginBottom: 56 }} />
        <div className="cv-saison">
          {t.saison.plats.map((p, k) => (
            <article key={p.nom}>
              <Photo config={config} id={`saison${k + 1}`} className="cv-saison__photo" />
              <h3>{p.nom}</h3>
              <p>{p.texte}</p>
            </article>
          ))}
        </div>
        {capaciteActive(config, "menu") && (
          <p className="cv-centre cv-espace-haut"><LienInterne to="/carte" className="cv-bouton cv-bouton--contour">{t.saison.bouton}</LienInterne></p>
        )}
      </section>

      {capaciteActive(config, "cave") && (
        <section className="cv-section cv-vert" aria-labelledby="cv-t-cave-accueil">
          <div className="cv-conteneur cv-bandeau-cave">
            <Photo config={config} id="cave1" className="cv-bandeau-cave__photo" />
            <div>
              <h2 className="cv-titre" id="cv-t-cave-accueil">{t.caveAccueil.titre}</h2>
              <p>{t.caveAccueil.texte}</p>
              <LienInterne to="/cave" className="cv-bouton cv-bouton--contour">{t.caveAccueil.bouton}</LienInterne>
            </div>
          </div>
        </section>
      )}

      {(presse.length > 0 || avis.length > 0) && (
        <section className="cv-section cv-conteneur" aria-labelledby="cv-t-presse">
          <h2 className="cv-titre cv-centre" id="cv-t-presse">{presse.length ? t.presseTitre : t.avisTitre}</h2>
          <Filet style={{ marginBottom: 56 }} />
          <div className="cv-presse">
            {(presse.length ? presse.map((c) => ({ texte: c.citation, nom: c.source })) : avis).slice(0, 3).map((c, k) => (
              <blockquote key={k}>
                <p>« {c.texte} »</p>
                {c.nom && <cite className="cv-caps">{c.nom}</cite>}
              </blockquote>
            ))}
          </div>
        </section>
      )}

      <section className="cv-section cv-vert cv-reserver" aria-labelledby="cv-t-reserver">
        <Filet />
        <h2 id="cv-t-reserver">{t.reserverBande.titre}</h2>
        <p>{t.reserverBande.texte}</p>
        <BoutonReserver config={config} t={t} classe="cv-bouton cv-bouton--plein" />
      </section>
    </>
  );
}

function TitrePage({ titre, chapo }) {
  return (
    <header className="cv-titre-page cv-conteneur">
      <h1>{titre}</h1>
      <Filet />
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
      <section className="cv-conteneur cv-page-corps" aria-label={carte.titre}>
        {formules.length > 0 && (
          <>
            <div className="cv-menus">
              {formules.map((f) => <div key={f.nom}><span>{f.nom}</span><strong>{f.prix}</strong></div>)}
            </div>
            {carte.formules.note && <p className="cv-menus__note">{carte.formules.note}</p>}
          </>
        )}
        {onglets.length > 1 && (
          <div className="cv-onglets" role="tablist" aria-label={carte.titre} ref={refOnglets}>
            {onglets.map((o) => (
              <button key={o.id} type="button" role="tab" aria-selected={o.id === onglet?.id} onClick={() => setActif(o.id)}>{o.nom}</button>
            ))}
          </div>
        )}
        {!onglet && <p className="cv-note">{carte.carteVide}</p>}
        {onglet?.note ? <p className="cv-note">{onglet.note}</p> : <div className="cv-note-vide" />}
        <div className="cv-categories">
          {(onglet?.categories || []).map((c) => (
            <div className="cv-categorie" key={c.nom}>
              <h3>{c.nom}</h3>
              <ul>
                {(c.plats || []).filter((p) => p.nom).map((p) => (
                  <li className="cv-plat" key={p.nom}>
                    <span className="cv-plat__nom">{p.nom}</span>
                    {p.prix && <span className="cv-plat__prix">{p.prix}</span>}
                    {p.desc && <p className="cv-plat__desc">{p.desc}</p>}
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
  const cuvees = config.cuvees || [];
  const vins = (t.carte?.onglets || []).find((o) => /vin|wine/i.test(o.nom));
  return (
    <>
      <TitrePage titre={t.cave.titre} chapo={t.cave.chapo} />
      <section className="cv-conteneur cv-page-corps">
        <div className="cv-cave-photos">
          <Photo config={config} id="cave2" className="cv-cave-photos__grande" />
          <Photo config={config} id="cave3" className="cv-cave-photos__petite" />
        </div>
        {cuvees.length > 0 && (
          <>
            <h2 className="cv-titre cv-centre">{t.cave.cuveesTitre}</h2>
            <Filet style={{ marginBottom: 56 }} />
            <div className="cv-cuvees">
              {cuvees.map((c) => (
                <article className="cv-cuvee" key={c.nom}>
                  {c.millesime && <div className="cv-cuvee__millesime">{c.millesime}</div>}
                  <h3>{c.nom}</h3>
                  {c.region && <p className="cv-cuvee__region">{c.region}</p>}
                  {c.prix && <p className="cv-cuvee__prix">{c.prix}</p>}
                </article>
              ))}
            </div>
          </>
        )}
        {vins && capaciteActive(config, "menu") && (
          <p className="cv-centre cv-espace-haut"><LienInterne to={`/carte#${vins.id}`} className="cv-bouton cv-bouton--contour">{t.cave.toutesLesVins}</LienInterne></p>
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
      <section className="cv-conteneur cv-page-corps">
        {(h.blocs || []).slice(0, 2).map((b, k) => (
          <div key={k} className={`cv-histoire${k % 2 ? " cv-histoire--inverse" : ""}`}>
            <Photo config={config} id={`maison${k + 1}`} className="cv-histoire__photo" />
            <div>
              <h2>{b.titre}</h2>
              {String(b.texte || "").split(/\n+/).map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
        ))}
        {(h.producteurs || []).length > 0 && (
          <>
            <h2 className="cv-titre cv-centre cv-espace-haut-grand">{h.producteursTitre}</h2>
            <Filet style={{ marginBottom: 48 }} />
            <ul className="cv-producteurs">
              {h.producteurs.map((p) => <li key={p.nom}><strong>{p.nom}</strong><span>{p.lieu}</span></li>)}
            </ul>
          </>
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
      <section className="cv-conteneur cv-page-corps">
        {sections.length > 1 && (
          <div className="cv-filtres" role="group" aria-label={t.galerie.titre}>
            <button type="button" aria-pressed={!filtre} onClick={() => setFiltre(null)}>{t.galerie.tout}</button>
            {sections.map((s) => (
              <button key={s.id} type="button" aria-pressed={filtre === s.id} onClick={() => setFiltre(s.id)}>{s.nom}</button>
            ))}
          </div>
        )}
        <ul className="cv-galerie">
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
      <section className="cv-conteneur cv-page-corps">
        <div className="cv-salons">
          {p.salons.map((s, k) => (
            <article className="cv-salon" key={s.nom}>
              <Photo config={config} id={`prive${k + 1}`} className="cv-salon__photo" />
              <h2>{s.nom}</h2>
              {s.capacite && <p className="cv-salon__capacite">{s.capacite}</p>}
              {s.texte && <p>{s.texte}</p>}
            </article>
          ))}
        </div>
        <div className="cv-privatiser-contact">
          <Filet style={{ marginBottom: 30 }} />
          <p>{t.privatiser.devisTexte}</p>
          {email ? (
            <a href={`mailto:${email}?subject=${encodeURIComponent(t.privatiser.devisSujet)}`} className="cv-bouton cv-bouton--plein">{t.privatiser.devisBouton}</a>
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
      <section className="cv-conteneur cv-infos">
        <div>
          {(infos.adresse || infos.metro || tel) && <h2>{t.infos.adresse}</h2>}
          {infos.adresse && <p>{infos.adresse}{infos.metro && <><br />{t.infos.metro} {infos.metro}</>}</p>}
          {tel && <p><a href={`tel:${tel}`}>{infos.telephone}</a></p>}
          {infos.email && <p><a href={`mailto:${infos.email}`}>{infos.email}</a></p>}
          {horaires.length > 0 && (
            <>
              <h2>{t.infos.horaires}</h2>
              <ul className="cv-horaires">
                {horaires.map((h) => {
                  const services = servicesHoraires(h.heures);
                  return (
                    <li key={h.jour}>
                      <span>{h.jour}</span>
                      <span className="cv-services">{services.length ? services.map((s, k) => <span key={k}>{s}</span>) : h.heures}</span>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
          <p className="cv-actions">
            <BoutonReserver config={config} t={t} texte={t.nav.reserverTable} />
            {cadeaux && <a href={cadeaux.url} target="_blank" rel="noreferrer" className="cv-bouton cv-bouton--contour">{cadeaux.libelle}</a>}
          </p>
        </div>
        <CarteGoogle embedUrl={infos.googleMapsEmbed} adresse={infos.adresse} classe="cv-plan" />
      </section>
      {faq.length > 0 && (
        <section className="cv-conteneur cv-page-corps" aria-labelledby="cv-t-faq">
          <h2 className="cv-titre cv-centre" id="cv-t-faq">{t.infos.faqTitre}</h2>
          <Filet style={{ marginBottom: 40 }} />
          <div className="cv-faq">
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
    <footer className="cv-pied">
      <Filet />
      <p className="cv-pied__nom">{config.nom}</p>
      {t.hero.label && <p className="cv-caps cv-pied__label">{t.hero.label}</p>}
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
// direct, rechargement). Rien n’est affiché un instant, au lieu de renvoyer
// le visiteur à l’accueil avant de savoir si la page existe.
function PageSi({ actif, attente = false, children }) {
  const { search } = useLocation();
  if (attente) return null;
  return actif ? children : <Navigate to={{ pathname: "/", search }} replace />;
}

function Site({ config, mode, onChangerTheme }) {
  const [lang, setLang] = useState("fr");
  const t = config.contenu?.[lang] || config.contenu?.fr;
  const refEtiquette = useRef(null);
  const [etiquetteVisible, setEtiquetteVisible] = useState(true);
  const { pathname } = useLocation();

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => {
    const el = refEtiquette.current;
    if (!el || typeof IntersectionObserver === "undefined") { setEtiquetteVisible(false); return undefined; }
    const obs = new IntersectionObserver((e) => setEtiquetteVisible(e[0].isIntersecting), { rootMargin: "-90px 0px 0px 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, [pathname]);

  return (
    <div className="clos">
      {config.annonce?.texte && (
        <p className="cv-annonce" role="status">
          {config.annonce.lien ? <a href={config.annonce.lien} target="_blank" rel="noreferrer">{config.annonce.texte}</a> : config.annonce.texte}
        </p>
      )}
      <Entete config={config} t={t} lang={lang} setLang={setLang} mode={mode} onChangerTheme={onChangerTheme} etiquetteVisible={etiquetteVisible} />
      <main>
        <Routes>
          <Route path="/" element={<Accueil config={config} t={t} refEtiquette={refEtiquette} />} />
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

export default function ClosVermeilTemplate({ config, mode, onChangerTheme }) {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Site config={config} mode={mode} onChangerTheme={onChangerTheme} />
    </BrowserRouter>
  );
}
