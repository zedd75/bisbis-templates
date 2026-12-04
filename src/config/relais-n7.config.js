// ============================================================
//  FICHIER DE CONFIGURATION — démo du design « relais routier »
//  (offre Signature)
// ------------------------------------------------------------
//  Restaurant FICTIF : le Relais N7, cuisine de relais routier, Paris 13ᵉ.
//  Pour un vrai client, on part de ce design avec SES photos et SES
//  textes, jamais avec ceux-ci.
//
//  AUCUNE PHOTO ICI : toutes les images se posent depuis le back-office
//  (logo, fond en matière, photo de la maison, galerie). Tant qu'un
//  emplacement est vide, le site affiche sa couleur de fond.
//
//  Même forme de données que le modèle Signature : carte à onglets et
//  formules, galerie par sections, avis, infos et réservation, thème
//  clair / sombre, annonce et boutons d'action.
// ============================================================

const plat = (nom, prix, desc = "") => ({ nom, prix, desc });

const theme = {
  primaire: "#b3121f",    // rouge des bornes kilométriques : 6,4:1 sur la carte
  surPrimaire: "#ffffff", // texte posé sur le rouge : 6,6:1
  secondaire: "#57524b",  // texte secondaire : 7,3:1 sur la carte
  note: "#b3121f",        // étoiles des avis
  carte: "#fbf9f5",       // papier de la carte posée sur le marbre
  fond: "#ece7df",        // couleur du marbre en attendant la photo
  texte: "#1d1b19",       // encre : 15,3:1 sur la carte
  policeTitres: "'Gloock', Georgia, serif",
  policeTexte: "'Karla', system-ui, sans-serif",
};

const config = {
  template: "signature",
  design: "routier",

  nom: "Relais N7",
  logo: null,
  restaurantId: "relais-n7",

  theme,
  themeDefaut: "clair",
  // La nuit, le marbre passe au vert sombre ; le rouge s'éclaircit pour
  // rester lisible (6,0:1).
  themeAlternatif: {
    ...theme,
    primaire: "#ff6b6b",
    surPrimaire: "#1d1b19",
    secondaire: "#c2bcb1",
    note: "#ff6b6b",
    carte: "#262c27",
    fond: "#1f2420",
    texte: "#f1ece3",
  },

  hero: {
    image: "",
    titre: "Relais N7",
    sousTitre: "Cuisine de relais routier, comme sur la route des vacances. Paris 13ᵉ, porte d'Italie.",
  },

  // Texture plein écran derrière l'accueil et la carte.
  fond: { image: "" },

  // Le motif du design : une borne kilométrique dessinée, sans image.
  borne: { haut: "N7", bas: "0", legende: "Kilomètre zéro de la route des vacances." },

  apropos: {
    titre: "La maison",
    texte:
      "Au temps des départs en vacances, on s'arrêtait dans les relais de la " +
      "Nationale 7 pour un œuf mayo, un steak frites et un café au comptoir. " +
      "Nous avons gardé l'esprit : des plats francs, des produits du marché, " +
      "une salle où l'on se sent attendu.",
    image: "",
  },

  galerie: { titre: "Galerie", images: [] },

  menus: {
    titre: "La carte",
    formules: {
      titre: "Formules du midi",
      note: "Du mardi au vendredi midi, hors jours fériés",
      items: [
        { nom: "Entrée + plat ou plat + dessert", prix: "19 €" },
        { nom: "Entrée + plat + dessert", prix: "24 €" },
      ],
    },
    onglets: [
      {
        id: "carte",
        nom: "La carte",
        note: "Tous nos plats sont faits maison. Viandes d'origine France.",
        categories: [
          {
            nom: "Pour commencer",
            plats: [
              plat("Œuf mayonnaise", "6 €", "Œufs bio, mayonnaise montée à la main, salade de saison."),
              plat("Poireaux vinaigrette", "8 €", "Noisettes torréfiées, moutarde à l'ancienne."),
              plat("Terrine de campagne", "9 €", "Maison, cornichons et pain grillé."),
              plat("Harengs pommes à l'huile", "9 €", "Oignons rouges, persil plat."),
            ],
          },
          {
            nom: "Les plats",
            plats: [
              plat("Steak frites, sauce au poivre", "22 €", "Faux-filet de 250 g, frites maison."),
              plat("Blanquette de veau à l'ancienne", "21 €", "Riz pilaf, champignons de Paris."),
              plat("Dos de cabillaud, beurre blanc", "23 €", "Poireaux fondants, pommes vapeur."),
              plat("Le plat du routier", "17 €", "Selon le marché du jour, demandez à l'équipe."),
            ],
          },
          {
            nom: "Pour finir",
            plats: [
              plat("Tarte Tatin, crème crue", "9 €"),
              plat("Mousse au chocolat à partager", "8 €"),
              plat("Île flottante, pralines roses", "8 €"),
            ],
          },
        ],
      },
      {
        id: "vins",
        nom: "Les vins",
        categories: [
          {
            nom: "Au verre et au pichet",
            plats: [
              plat("Côtes-du-rhône rouge", "6 € · 18 €", "Le verre · le pichet de 46 cl."),
              plat("Mâcon-villages blanc", "7 € · 20 €", "Le verre · le pichet de 46 cl."),
            ],
          },
          {
            nom: "En bouteille",
            plats: [
              plat("Brouilly", "32 €", "Beaujolais, gourmand et léger."),
              plat("Saint-Joseph", "44 €", "Rhône nord, épicé."),
            ],
          },
        ],
      },
    ],
  },

  avis: { titre: "Ils en parlent", items: [] },

  infos: {
    adresse: "Avenue d'Italie, 75013 Paris",
    telephone: "01 45 00 00 00",
    email: "",
    horaires: [
      { jour: "Lundi", heures: "Fermé" },
      { jour: "Mardi – Vendredi", heures: "12 h – 14 h 30 · 19 h – 23 h" },
      { jour: "Samedi", heures: "19 h – 23 h 30" },
      { jour: "Dimanche", heures: "12 h – 16 h" },
    ],
    googleMapsEmbed:
      "https://maps.google.com/maps?q=Avenue%20d'Italie%2075013%20Paris&output=embed",
  },
  reservationUrl: "",

  reseaux: { instagram: "", facebook: "" },

  annonce: null,
  boutons: [],

  sections: { apropos: true, galerie: true, menu: true, avis: true },
};

export default config;
