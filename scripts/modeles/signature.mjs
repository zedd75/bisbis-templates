// Modele SIGNATURE — une page, plus riche : galerie, onglets de carte, avis.
import { entete, blocTheme, blocInfos } from "./commun.mjs";

export const offre = "Signature";

export function construire(d) {
  return `${entete(d, offre)}
import { nourriture } from "./data/carte-auteuil.data.js";

const config = {
  template: "signature",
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

  // Galerie de repli. Les vraies photos viennent du back-office.
  galerie: {
    titre: "En images",
    // La galerie se remplit depuis le back-office (outil « Photos »).
    images: [],
  },

  // Carte de repli. La vraie carte vient du back-office.
  menus: {
    titre: "Cartes & menus",
    formules: {
      titre: "Menu dejeuner",
      note: "A personnaliser",
      items: [
        { nom: "Entree + Plat", prix: "0€" },
        { nom: "Plat + Dessert", prix: "0€" },
        { nom: "Entree + Plat + Dessert", prix: "0€" },
      ],
    },
    onglets: [
      {
        id: "carte",
        nom: "La carte",
        categories: [
          { nom: "Entrees", plats: nourriture.mezzes },
          { nom: "Plats", plats: nourriture.grillades },
          { nom: "Desserts", plats: nourriture.desserts },
        ],
      },
    ],
  },

  // Avis de repli. Les vrais avis viennent du back-office.
  // A remplir avec de VRAIS avis Google recopies : inventer un avis
  // tombe sous l'article L.132-2 du code de la consommation.
  avis: {
    titre: "Ils en parlent",
    items: [],
  },

${blocInfos(d)}

  sections: {
    apropos: true,
    menu: true,
    galerie: true,
    avis: true,
  },
};

export default config;
`;
}
