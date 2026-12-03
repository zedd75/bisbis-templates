// Modele ESSENTIEL — une page unique, navigation par ancres.
import { entete, blocTheme, blocInfos } from "./commun.mjs";

export const offre = "Essentiel";

export function construire(d) {
  return `${entete(d, offre)}
import { nourriture } from "./data/carte-auteuil.data.js";

const config = {
  template: "essentiel",
  nom: "${d.nom}",
  logo: null,

  // Relie ce site au back-office. SANS cette ligne, le restaurateur
  // modifierait dans le vide : ses changements ne remonteraient jamais.
  restaurantId: "${d.restaurantId}",

${blocTheme(d)}

  hero: {
    image: "", // photo d'accueil : depuis le back-office
    titre: "${d.nom}",
    sousTitre: "${d.slogan}",
  },

  apropos: {
    titre: "Notre maison",
    texte:
      "Presentez ici le restaurant en trois ou quatre phrases : son histoire, " +
      "sa cuisine, ce qui le rend unique. (Texte a personnaliser.)",
    image: "", // photo de la salle : depuis le back-office
  },

  // Carte de repli. La vraie carte vient du back-office.
  menu: {
    titre: "La carte",
    categories: [
      { nom: "Entrees", plats: nourriture.mezzes },
      { nom: "Plats", plats: nourriture.grillades },
      { nom: "Desserts", plats: nourriture.desserts },
    ],
  },

${blocInfos(d)}

  sections: {
    apropos: true,
    menu: true,
  },
};

export default config;
`;
}
