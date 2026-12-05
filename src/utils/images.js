// Applique les images pilotées depuis le back-office à la config du site.
// Chaque template range ses images différemment : ce fichier sait où poser
// chaque emplacement. Une valeur vide ou absente laisse l'image d'origine.
export function appliquerImages(config, images) {
  if (!images || Object.keys(images).length === 0) return config;

  const v = (id) => {
    const x = images[id];
    return typeof x === "string" && x.trim() ? x.trim() : null;
  };

  // Point de cadrage saisi dans le back-office : « X% Y% » seulement, sinon
  // ignore (le site garde alors le centre).
  const cadrage = (id) => {
    const x = images[`cadrage.${id}`];
    const m = typeof x === "string" ? x.match(/^(\d{1,3})% (\d{1,3})%$/) : null;
    return m && Number(m[1]) <= 100 && Number(m[2]) <= 100 ? x : null;
  };

  let out = config;
  if (v("logo")) out = { ...out, logo: v("logo") };

  if (config.template === "prestige") {
    // Les emplacements sont ceux que la config du site declare dans
    // `images` (hero, story1, story2 pour Le Doric ; carrousel, saison,
    // cave… pour un autre design). Une cle inconnue du site est ignoree.
    const maj = {};
    const cadrages = {};
    for (const id of Object.keys(config.images || {})) {
      if (id === "galerie") continue;
      if (v(id)) maj[id] = v(id);
      if (v(id) && cadrage(id)) cadrages[id] = cadrage(id);
    }
    if (Object.keys(maj).length) {
      out = { ...out, images: { ...out.images, ...maj } };
    }
    if (Object.keys(cadrages).length) {
      out = { ...out, cadrages: { ...out.cadrages, ...cadrages } };
    }
    return out;
  }

  // Essentiel et Signature : hero.image et apropos.image, avec leur point de
  // cadrage (l'endroit que le site garde visible quand il recadre).
  const poser = (id) => ({ image: v(id), ...(cadrage(id) ? { cadrage: cadrage(id) } : {}) });
  if (v("hero")) out = { ...out, hero: { ...out.hero, ...poser("hero") } };
  if (v("apropos")) out = { ...out, apropos: { ...out.apropos, ...poser("apropos") } };
  // Emplacements propres a un design (bandeau de la carte, fond en
  // matiere…) : seulement si sa config declare la cle. Ailleurs, la cle est
  // ignoree : aucun emplacement n'est cree dans un site qui ne sait pas
  // l'afficher.
  for (const id of ["bandeau", "fond"]) {
    if (v(id) && out[id]) out = { ...out, [id]: { ...out[id], ...poser(id) } };
  }
  return out;
}
