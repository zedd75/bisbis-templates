// CHARGEMENT DES PHOTOS — n'afficher une photo qu'une fois arrivée.
//
// Pourquoi : les photos d'un site viennent du back-office, qui répond une
// fraction de seconde après l'ouverture de la page. Afficher entre-temps une
// image de remplacement (un rectangle « 1920 × 1080 ») se voyait à chaque
// chargement. On ne montre donc rien, la couleur de fond du site, puis la
// vraie photo en fondu, une fois entièrement téléchargée.
//
// Logique pure : le constructeur d'image du navigateur est injecté, pour
// pouvoir tester sans navigateur.

// Une adresse de photo utilisable, ou null (vide, absente, pas un texte).
export function urlAffichable(url) {
  return typeof url === "string" && url.trim() ? url.trim() : null;
}

// Valeur CSS `background-image` sûre : l'adresse est mise entre guillemets,
// sinon une apostrophe (« Photo d'accueil ») ou une parenthèse la casse et le
// navigateur n'affiche rien.
export function fondCss(url) {
  const u = urlAffichable(url);
  if (!u) return undefined;
  const echappee = u.replace(/["\\\n\r]/g, (c) => encodeURIComponent(c));
  return `url("${echappee}")`;
}

// Télécharge la photo sans l'afficher. Résout avec son adresse quand elle est
// prête, échoue si elle ne se charge pas (adresse morte, photo supprimée).
export function prechargerImage(url, CreerImage = globalThis.Image) {
  const u = urlAffichable(url);
  if (!u) return Promise.reject(new Error("Aucune photo à charger."));
  if (typeof CreerImage !== "function") return Promise.resolve(u);
  return new Promise((resoudre, rejeter) => {
    const img = new CreerImage();
    img.onload = () => resoudre(u);
    img.onerror = () => rejeter(new Error(`Photo introuvable : ${u}`));
    img.src = u;
  });
}
