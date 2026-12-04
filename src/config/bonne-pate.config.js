// ============================================================
//  FICHIER DE CONFIGURATION — démo du design « carton à pizza » (offre Essentiel)
// ------------------------------------------------------------
//  Restaurant FICTIF : BONNE PÂTE, pizzeria au levain, Paris 11ᵉ. Pour un
//  vrai client, on part de ce design avec SES photos et SES textes, jamais
//  avec ceux-ci.
//
//  AUCUNE PHOTO ICI : toutes les images du site se posent depuis le
//  back-office (logo, la pizza de l'accueil, la photo « la maison », le
//  bandeau de la carte). Tant qu'un emplacement est vide, le site affiche
//  sa couleur de fond.
//
//  Même forme de données que le modèle Essentiel : le back-office pilote la
//  carte, les infos, les images, les textes, l'annonce et les boutons
//  d'action.
// ============================================================

const plat = (nom, prix, desc) => ({ nom, prix, desc });

const config = {
  template: "essentiel",
  design: "bonne-pate",

  nom: "Bonne Pâte",
  logo: null,
  restaurantId: "bonne-pate",

  // Deux encres sur un carton : le bleu cobalt en aplats, le jaune pour le
  // texte géant et les pastilles de prix, le blanc pour la carte.
  // Contrastes mesurés dans la maquette : jaune sur cobalt 7,3:1 ; blanc sur
  // cobalt 10,5:1 ; cobalt sur blanc 10,5:1 ; bleu pâle sur cobalt 6,9:1.
  theme: {
    primaire: "#ffd23f",
    surPrimaire: "#1b2fa6",
    secondaire: "#c9d0f5",
    fond: "#1b2fa6",
    carte: "#ffffff",
    texte: "#ffffff",
    policeTitres: "'Anybody', 'Arial Narrow', sans-serif",
    policeTexte: "'Commissioner', system-ui, sans-serif",
  },

  hero: {
    image: "",
    titre: "Bonne Pâte",
    sousTitre:
      "Pizzas au levain, pâte levée 48 heures, cuites au feu de bois. " +
      "Sur place, à emporter ou livrées. Paris 11ᵉ.",
  },

  // Le motif du design : l'anneau de texte qui tourne autour de la pizza.
  anneau: "Four à bois à 450 °C · Levain maison · Pâte levée 48 h · ",

  apropos: {
    titre: "Une bonne pâte",
    texte:
      "Chez nous, la pâte prend son temps : un levain nourri chaque matin, " +
      "quarante-huit heures de repos, puis deux minutes dans un four à bois " +
      "qui monte à 450 °C. Le reste, c'est une bande du quartier qui aime " +
      "recevoir, des produits choisis chez les voisins et des pizzas qu'on a " +
      "envie de partager.",
    image: "",
  },

  // Les trois chiffres de la maison, sous la présentation.
  chiffres: [
    { valeur: "48 h", legende: "de levée" },
    { valeur: "450 °C", legende: "dans le four" },
    { valeur: "90 s", legende: "de cuisson" },
  ],

  // Photo large au-dessus de la carte (le four).
  bandeau: { image: "" },

  menu: {
    titre: "La carte",
    categories: [
      {
        nom: "Les rouges",
        plats: [
          plat("La Bonne Pâte", "11 €", "Tomate, fior di latte, basilic, huile d'olive."),
          plat("La Reine des Prés", "13 €", "Tomate, jambon blanc, champignons de Paris, olives noires."),
          plat("La Gourmande", "14 €", "Tomate, chorizo doux, poivrons rôtis, oignons rouges."),
          plat("La Piquante", "15 €", "Tomate, saucisse pimentée, mozzarella fumée, miel au piment."),
        ],
      },
      {
        nom: "Les blanches",
        plats: [
          plat("La Chèvre-Feuille", "14 €", "Crème, chèvre frais, miel de châtaignier, noix, roquette."),
          plat("La Montagnarde", "15 €", "Crème, reblochon, pommes de terre, lardons, oignons."),
          plat("La Verte", "15 €", "Crème de petits pois, burrata, menthe, zeste de citron."),
        ],
      },
      {
        nom: "À côté",
        plats: [
          plat("Pain du four à l'ail", "5 €", "Pâte au levain, ail confit, herbes, fleur de sel."),
          plat("Burrata et tomates", "9 €", "Tomates de saison, basilic, huile d'olive."),
        ],
      },
      {
        nom: "Desserts et boissons",
        plats: [
          plat("Tiramisu maison", "7 €", "Mascarpone, café, cacao."),
          plat("La Douce", "8 €", "Petite pizza à la pâte à tartiner noisette."),
          plat("Limonade artisanale", "4,50 €", "Citron, gingembre ou framboise."),
        ],
      },
    ],
  },

  infos: {
    adresse: "Rue de la Roquette, 75011 Paris",
    telephone: "01 45 00 00 00",
    email: "",
    horaires: [
      { jour: "Lundi", heures: "Fermé" },
      { jour: "Mardi – Jeudi", heures: "18 h 30 – 22 h 30" },
      { jour: "Vendredi – Samedi", heures: "12 h – 14 h 30 · 18 h 30 – 23 h" },
      { jour: "Dimanche", heures: "18 h 30 – 22 h" },
    ],
    googleMapsEmbed:
      "https://maps.google.com/maps?q=Rue%20de%20la%20Roquette%2075011%20Paris&output=embed",
  },

  reseaux: { instagram: "", facebook: "" },

  // Pilotés par le back-office (blocs) ; vides par défaut dans la démo.
  annonce: null,
  boutons: [],

  sections: { apropos: true, menu: true },
};

export default config;
