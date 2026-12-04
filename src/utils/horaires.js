// Horaires : découpe la ligne d'un jour en services (le midi, le soir).
//
// Le restaurateur écrit ses horaires en texte libre depuis le back-office,
// par exemple « 12 h – 14 h 30 · 19 h – 23 h ». Affichée d'un bloc sur un
// téléphone, cette ligne se coupait au hasard d'un espace et laissait
// « – 23 h » seul en dessous. En séparant les services, le site peut les
// ranger l'un sous l'autre sans jamais couper un horaire en deux.
//
// Séparateurs reconnus : point médian, barre oblique, barre verticale et
// point-virgule. Le tiret reste à l'intérieur d'un service (« 12 h – 14 h »).
const SEPARATEURS = /\s*[·/|;]\s*/;

export function servicesHoraires(heures) {
  if (typeof heures !== "string") return [];
  return heures
    .split(SEPARATEURS)
    .map((s) => s.trim())
    .filter(Boolean);
}
