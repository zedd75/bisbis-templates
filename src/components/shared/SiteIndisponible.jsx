// Page montrée quand le site a été mis hors ligne depuis le back-office.
// Sobre et neutre : le nom du restaurant, une phrase, rien d'autre. Ni la
// carte, ni les photos, ni les coordonnées ne sont affichées. Les moteurs de
// recherche sont priés de ne pas l'indexer.
export default function SiteIndisponible({ config }) {
  return (
    <main className="site-indisponible">
      <meta name="robots" content="noindex, nofollow" />
      <title>{`${config.nom} — site momentanément indisponible`}</title>
      <p className="site-indisponible__nom">{config.nom}</p>
      <h1 className="site-indisponible__titre">Ce site est momentanément indisponible.</h1>
      <p className="site-indisponible__texte">Merci de revenir un peu plus tard.</p>
    </main>
  );
}
