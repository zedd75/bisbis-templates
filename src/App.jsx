// CHEF D'ORCHESTRE
// 1. Charge la config du client actif
// 2. Choisit le bon template selon config.template
// 3. Transforme chaque couleur/police du thème en variable CSS
import Seo from "./components/shared/Seo.jsx";
import useMenuSheet from "./hooks/useMenuSheet.js";
import useMenuSupabase from "./hooks/useMenuSupabase.js";
import { appliquerMenu } from "./utils/menuSheet.js";
import useFormulesSupabase from "./hooks/useFormulesSupabase.js";
import { appliquerFormules } from "./utils/formules.js";
import useGalerieSupabase from "./hooks/useGalerieSupabase.js";
import useAvisSupabase from "./hooks/useAvisSupabase.js";
import useInfosSupabase from "./hooks/useInfosSupabase.js";
import { appliquerGalerie } from "./utils/galerie.js";
import { appliquerAvis } from "./utils/avis.js";
import { appliquerInfos } from "./utils/infos.js";
import { appliquerImages } from "./utils/images.js";
import useTextesSupabase from "./hooks/useTextesSupabase.js";
import useContenusSupabase from "./hooks/useContenusSupabase.js";
import { appliquerContenus } from "./utils/contenus.js";
import { appliquerTextes } from "./utils/textes.js";
import { appliquerCapacites } from "./utils/capacites.js";
import { themeActif } from "./utils/theme.js";
import useTheme from "./hooks/useTheme.js";
import bistrotConfig from "./config/client.config.js";
import palmaConfig from "./config/casa-palma.config.js";
import doricConfig from "./config/le-doric.config.js";
import mordsConfig from "./config/mords.config.js";
import relaisConfig from "./config/relais-n7.config.js";
import bonnePateConfig from "./config/bonne-pate.config.js";
import bienServiConfig from "./config/bien-servi.config.js";
import closVermeilConfig from "./config/clos-vermeil.config.js";
import laMadrugadaConfig from "./config/la-madrugada.config.js";
import leVaisselierConfig from "./config/le-vaisselier.config.js";
import EssentielTemplate from "./templates/EssentielTemplate.jsx";
import SignatureTemplate from "./templates/SignatureTemplate.jsx";
import PrestigeTemplate from "./templates/PrestigeTemplate.jsx";
import MordsTemplate from "./templates/MordsTemplate.jsx";
import RoutierTemplate from "./templates/RoutierTemplate.jsx";
import BonnePateTemplate from "./templates/BonnePateTemplate.jsx";
import BienServiTemplate from "./templates/BienServiTemplate.jsx";
import ClosVermeilTemplate from "./templates/ClosVermeilTemplate.jsx";
import LaMadrugadaTemplate from "./templates/LaMadrugadaTemplate.jsx";
import LeVaisselierTemplate from "./templates/LeVaisselierTemplate.jsx";
import PageLegale from "./components/shared/PageLegale.jsx";
import SiteIndisponible from "./components/shared/SiteIndisponible.jsx";
import useSiteHorsLigne from "./hooks/useSiteHorsLigne.js";
import { CHEMIN_MENTIONS, CHEMIN_CONFIDENTIALITE } from "./config/legal.js";
import "./styles/theme.css";
import "./styles/legal.css";

// ------------------------------------------------------------
//  SÉLECTION DU CLIENT AFFICHÉ
//  1) ?client=xxx dans l'URL   (ex: http://localhost:5173/?client=doric)
//  2) sinon le dernier choix mémorisé dans cet onglet
//  3) sinon le client par défaut ci-dessous
//  Chaque nouveau client généré s'ajoute dans ce registre.
// ------------------------------------------------------------
const CLIENTS = {
  bistrot: bistrotConfig, // démo Essentiel
  palma: palmaConfig,     // démo Signature
  doric: doricConfig,     // démo Premium
  mords: mordsConfig,     // démo Essentiel, design MORDS
  relais: relaisConfig,   // démo Signature, design relais routier
  "bonne-pate": bonnePateConfig, // démo Essentiel, design carton à pizza
  "bien-servi": bienServiConfig, // démo Signature, design rideau de fer
  "clos-vermeil": closVermeilConfig, // démo Prestige, design étiquette de grand vin
  "la-madrugada": laMadrugadaConfig, // démo Prestige, design rótulo peint à la main
  "le-vaisselier": leVaisselierConfig, // démo Prestige, design faïence peinte
};
const parametre = new URLSearchParams(window.location.search).get("client");
if (parametre && CLIENTS[parametre]) {
  sessionStorage.setItem("client", parametre);
}
const config = CLIENTS[sessionStorage.getItem("client")] || palmaConfig;

// Associe un nom de template à son composant.
const TEMPLATES = {
  essentiel: EssentielTemplate,
  signature: SignatureTemplate,
  prestige: PrestigeTemplate,
};

// Designs : plusieurs mises en page pour une même offre, avec les mêmes
// données. `config.design` choisit la mise en page ; sans design connu, le
// template de l'offre s'applique.
const DESIGNS = {
  mords: MordsTemplate,
  routier: RoutierTemplate,
  "bonne-pate": BonnePateTemplate,
  "bien-servi": BienServiTemplate,
  "clos-vermeil": ClosVermeilTemplate,
  "la-madrugada": LaMadrugadaTemplate,
  "le-vaisselier": LeVaisselierTemplate,
};

// ------------------------------------------------------------
//  PAGES LÉGALES
//  Elles remplacent le template au lieu de s'y ajouter : elles sont
//  communes aux 3 offres et ne dépendent d'aucune mise en scène.
//  Lu une seule fois : on n'y arrive que par un vrai chargement de page
//  (lien du pied de page, ou adresse tapée), jamais en navigation interne.
//  ⚠️ index.html doit connaître ces mêmes chemins, sinon sa redirection
//  vers le showroom les rendrait injoignables dans un onglet neuf.
// ------------------------------------------------------------
const cheminActuel = window.location.pathname.replace(/\/+$/, "") || "/";
const PAGE_LEGALE =
  cheminActuel === CHEMIN_MENTIONS
    ? "mentions"
    : cheminActuel === CHEMIN_CONFIDENTIALITE
      ? "confidentialite"
      : null;

export default function App() {
  // Menu piloté à distance. Priorité :
  //   1) Supabase (via config.restaurantId) — mis à jour par le back-office
  //   2) sinon un CSV (config.menuSheet)
  //   3) sinon le menu statique de la config
  const { onglets: ongletsSupabase, traductions } = useMenuSupabase(config.restaurantId);
  const { onglets: ongletsSheet } = useMenuSheet(config.menuSheet);
  const formules = useFormulesSupabase(config.restaurantId);
  const { sections: galerieSections, images: imagesSite, capacites } = useGalerieSupabase(
    config.restaurantId
  );
  const { avis } = useAvisSupabase(config.restaurantId);
  const { infos } = useInfosSupabase(config.restaurantId);
  const textes = useTextesSupabase(config.restaurantId);
  // Annonce et boutons d'action (blocs du back-office) : lecture séparée,
  // sans effet sur le reste si la base ne connaît pas encore ces blocs.
  const contenus = useContenusSupabase(config.restaurantId);
  // Mis hors ligne depuis le back-office (impayé) : false au moindre doute.
  const horsLigne = useSiteHorsLigne(config.restaurantId);
  const onglets = ongletsSupabase || ongletsSheet;
  const configAvecMenu = onglets
    ? appliquerMenu(config, onglets, traductions)
    : config;
  const configAvecGalerie = appliquerGalerie(appliquerFormules(configAvecMenu, formules), galerieSections);
  const configAvecAvis = appliquerAvis(configAvecGalerie, avis);
  const configAvecImages = appliquerImages(configAvecAvis, imagesSite);
  // Textes et réseaux sociaux saisis dans le back-office : un champ vide
  // garde le texte écrit dans la config.
  const configAvecTextes = appliquerTextes(configAvecImages, textes);
  const configAvecInfos = appliquerInfos(configAvecTextes, infos);
  const configFinal = appliquerContenus(appliquerCapacites(configAvecInfos, capacites), contenus);

  const Template = DESIGNS[configFinal.design] || TEMPLATES[configFinal.template] || EssentielTemplate;

  // Mode d'affichage choisi par le visiteur (défaut : celui du template).
  const [mode, setMode] = useTheme(configFinal);

  // Chaque clé du thème ACTIF devient une variable CSS.
  // Ex : { or: "#CAAF63" }  ->  --or: #CAAF63
  const themeVars = {};
  for (const [cle, valeur] of Object.entries(themeActif(configFinal, mode))) {
    themeVars[`--${cle}`] = valeur;
  }

  // Sortie APRÈS tous les hooks : leur ordre doit rester constant.
  // Seo n'est pas monté ici, il écraserait le titre de la page légale.
  if (PAGE_LEGALE) {
    return (
      <div className="site" style={themeVars} data-theme={mode}>
        <PageLegale
          config={configFinal}
          page={PAGE_LEGALE}
          mode={mode}
          onChangerTheme={setMode}
        />
      </div>
    );
  }

  // Site mis hors ligne : une page neutre, ni carte, ni photos, ni coordonnées.
  if (horsLigne) {
    return (
      <div className="site" style={themeVars} data-theme={mode}>
        <SiteIndisponible config={configFinal} />
      </div>
    );
  }

  return (
    <div className="site" style={themeVars} data-theme={mode}>
      <Seo config={configFinal} />
      <Template config={configFinal} mode={mode} onChangerTheme={setMode} />
    </div>
  );
}
