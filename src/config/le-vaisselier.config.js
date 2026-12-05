// ============================================================
//  FICHIER DE CONFIGURATION — démo du design « faïence peinte »
//  (offre Prestige, plusieurs pages, bilingue)
// ------------------------------------------------------------
//  Restaurant FICTIF : LE VAISSELIER, bistrot parisien depuis 1928,
//  Paris 9ᵉ. Pour un vrai client, on part de ce design avec SES photos et
//  SES textes, jamais avec ceux-ci.
//
//  AUCUNE PHOTO ICI : toutes les images se posent depuis le back-office
//  (illustrations peintes, assiettes de l'accueil, cave, maison, espaces à
//  privatiser, galerie). Tant qu'un emplacement est vide, le site affiche
//  l'émail de l'assiette ou la couleur du fond.
//
//  Même contrat que le modèle Prestige (textes par langue dans `contenu`,
//  carte à onglets et formules, histoire, galerie, réservation), plus les
//  blocs du back-office : annonce, boutons d'action, privatisation,
//  questions fréquentes, presse, cuvées du moment (les bouteilles).
// ============================================================

const plat = (nom, prix, desc) => ({ nom, prix, desc });

// La carte de démonstration (le back-office la remplace).
const ONGLETS = [
  {
    id: "cuisine",
    nom: "La carte",
    note: "Pain de la boulangerie d'à côté, beurre de baratte, tout est fait maison.",
    categories: [
      { nom: "Pour commencer", plats: [
        plat("Œufs mayo", "7 €", "Œufs bio, mayonnaise montée à la main, ciboulette."),
        plat("Poireaux vinaigrette", "9 €", "Noisettes torréfiées, œuf mimosa."),
        plat("Soupe à l'oignon gratinée", "11 €", "Bouillon de bœuf, croûton, comté."),
        plat("Terrine de campagne", "10 €", "Cornichons, pickles d'oignons, pain grillé."),
        plat("Six escargots de Bourgogne", "12 €", "Beurre persillé, ail rose."),
        plat("Hareng pommes à l'huile", "10 €", "Pommes de terre tièdes, oignons rouges."),
        plat("Os à moelle", "11 €", "Fleur de sel, pain grillé."),
        plat("Salade de lentilles du Puy", "9 €", "Échalote, persil, vinaigrette à la moutarde. Végétarien."),
      ] },
      { nom: "Les plats", plats: [
        plat("Bœuf bourguignon", "24 €", "Mijoté au vin de Bourgogne, lardons, purée maison."),
        plat("Blanquette de veau", "23 €", "Riz pilaf, carottes, champignons de Paris."),
        plat("Steak frites", "26 €", "Faux-filet, sauce au poivre, frites maison."),
        plat("Confit de canard", "25 €", "Pommes sarladaises, salade frisée."),
        plat("Sole meunière", "34 €", "Beurre noisette, citron, pommes vapeur."),
        plat("Poulet rôti du dimanche", "22 €", "Jus de rôti, gratin dauphinois."),
        plat("Gratin de légumes d'hiver", "19 €", "Courge, céleri, béchamel au comté. Végétarien."),
        plat("Andouillette AAAAA", "22 €", "Moutarde à l'ancienne, frites maison."),
        plat("Quenelle de brochet", "24 €", "Sauce Nantua, riz pilaf."),
      ] },
    ],
  },
  {
    id: "fromages-desserts",
    nom: "Fromages & desserts",
    note: "",
    categories: [
      { nom: "Fromages", plats: [
        plat("Assiette de trois fromages", "12 €", "Selon l'arrivage du fromager, confiture de cerises noires."),
        plat("Saint-Marcellin rôti", "10 €", "Miel, noix, salade."),
      ] },
      { nom: "Desserts", plats: [
        plat("Île flottante", "9 €", "Crème anglaise vanille, caramel, pralines roses."),
        plat("Mousse au chocolat", "9 €", "Servie à la louche, à volonté."),
        plat("Crème brûlée", "9 €", "Vanille de Madagascar."),
        plat("Tarte Tatin", "10 €", "Crème crue normande."),
        plat("Profiteroles", "11 €", "Glace vanille, chocolat chaud."),
        plat("Café gourmand", "10 €", "Trois petites douceurs de la maison."),
        plat("Riz au lait", "8 €", "Caramel au beurre salé."),
      ] },
    ],
  },
  {
    id: "vins",
    nom: "Les vins",
    note: "Le pot lyonnais (46 cl) pour les grandes tablées.",
    categories: [
      { nom: "Au verre", plats: [
        plat("Bourgogne aligoté", "7 €", "12 cl. Frais, citronné."),
        plat("Saumur blanc", "8 €", "12 cl. Chenin, Loire."),
        plat("Côtes-du-Rhône", "7 €", "12 cl. Grenache, épices."),
        plat("Morgon", "9 €", "12 cl. Gamay, fruits rouges."),
        plat("Champagne brut", "13 €", "12 cl. Vigneron de la Marne."),
      ] },
      { nom: "En bouteille", plats: [
        plat("Morgon « Côte du Py » 2022", "39 €", ""),
        plat("Saumur blanc 2021", "34 €", ""),
        plat("Chablis 2022", "48 €", ""),
        plat("Cornas 2020", "72 €", ""),
        plat("Pot lyonnais de Côtes-du-Rhône", "22 €", ""),
        plat("Sancerre rouge 2021", "45 €", ""),
        plat("Crozes-Hermitage 2021", "42 €", ""),
        plat("Muscadet sur lie 2023", "29 €", ""),
        plat("Champagne brut, vigneron", "68 €", ""),
      ] },
    ],
  },
  {
    id: "aperitifs",
    nom: "Apéritifs & cocktails",
    note: "",
    categories: [
      { nom: "Apéritifs", plats: [
        plat("Kir au vin blanc", "7 €", "Cassis, mûre ou pêche de vigne."),
        plat("Pastis", "5 €", "2 cl, carafe d'eau fraîche."),
        plat("Suze tonic", "8 €", ""),
        plat("Coupe de champagne", "13 €", ""),
        plat("Pineau des Charentes", "7 €", ""),
      ] },
      { nom: "Cocktails", plats: [
        plat("Le Vaisselier", "12 €", "Cognac, vermouth, sirop de coing, citron."),
        plat("French 75", "13 €", "Gin, citron, champagne."),
        plat("Spritz à la Suze", "11 €", ""),
      ] },
      { nom: "Sans alcool", plats: [
        plat("Citronnade maison", "6 €", ""),
        plat("Faux 75", "8 €", "Verjus, citron, eau pétillante."),
        plat("Diabolo", "5 €", "Menthe, grenadine ou citron."),
      ] },
    ],
  },
  {
    id: "boissons",
    nom: "Bières & boissons",
    note: "",
    categories: [
      { nom: "Bières et cidre", plats: [
        plat("Blonde de Paris", "4 € · 8 €", "20 cl · 50 cl."),
        plat("Ambrée d'abbaye", "4,50 € · 9 €", "20 cl · 50 cl."),
        plat("Blanche de Paris", "7 €", "Bouteille de 33 cl."),
        plat("Cidre fermier brut", "6 €", "Bouteille de 33 cl."),
      ] },
      { nom: "Softs et jus", plats: [
        plat("Coca-Cola ou Coca-Cola Zéro", "5 €", ""),
        plat("Jus de pomme fermier", "5 €", ""),
        plat("Jus d'orange pressé", "6 €", ""),
        plat("Limonade artisanale", "5 €", ""),
        plat("Sirop à l'eau", "3 €", "Menthe, grenadine, citron."),
        plat("Eau plate ou pétillante", "6 €", "75 cl."),
      ] },
      { nom: "Cafés", plats: [
        plat("Café", "2,50 €", ""),
        plat("Grand crème", "4,50 €", ""),
        plat("Infusion du jardin", "4 €", ""),
      ] },
    ],
  },
  {
    id: "digestifs",
    nom: "Digestifs",
    note: "Servis en 4 cl.",
    categories: [
      { nom: "Digestifs", plats: [
        plat("Calvados", "9 €", ""),
        plat("Armagnac", "10 €", ""),
        plat("Poire Williams", "9 €", ""),
        plat("Chartreuse verte", "10 €", ""),
        plat("Cognac VSOP", "11 €", ""),
        plat("Marc de Bourgogne", "10 €", ""),
      ] },
    ],
  },
];

const FORMULES = {
  titre: "Formules",
  note: "Formules du midi du mardi au vendredi, selon l'ardoise.",
  items: [
    { nom: "Formule du midi, entrée et plat", prix: "22 €" },
    { nom: "Entrée, plat et dessert", prix: "27 €" },
    { nom: "Menu du dimanche", prix: "36 €" },
  ],
};

// Émail ivoire, bleu de grand feu, brun de manganèse, filet de rouge de fer.
// Contrastes mesurés dans la maquette sur l'émail : manganèse 14,1:1 ;
// bleu 8,1:1 ; texte secondaire 7,2:1 ; rouge 5,8:1.
// `bleu` est une couleur d'aplat (boutons, bande de la cave), `primaire` sa
// version texte : elles se séparent le soir.
const theme = {
  primaire: "#24468a",     // bleu de grand feu, en texte : titres, liens
  surPrimaire: "#f7f2e6",
  secondaire: "#5c4d42",   // texte secondaire
  fond: "#f7f2e6",         // l'émail ivoire
  texte: "#2b211b",        // le brun de manganèse
  panneau: "#efe7d4",      // l'émail un ton plus cuit : bandes, cartons
  bleu: "#24468a",         // aplat : boutons, galons
  surBleu: "#f7f2e6",      // texte sur l'aplat bleu (8,1:1)
  bande: "#24468a",        // la bande de la cave et le pied de page
  rouge: "#a8371f",        // rouge de fer en texte : prix, mots en italique
  rougeAplat: "#a8371f",   // rouge en aplat : survol des boutons, pastilles
  note: "#a8371f",
  policeTitres: "'Linden Hill', 'Times New Roman', serif",
  policeTexte: "'Libre Caslon Text', Georgia, serif",
};

const config = {
  template: "prestige",
  design: "le-vaisselier",

  nom: "Le Vaisselier",
  logo: null,
  restaurantId: "le-vaisselier",

  theme,
  themeDefaut: "clair",
  // Le soir : le bleu nuit de la salle, l'émail devient le texte. Les
  // assiettes, elles, restent en faïence blanche.
  themeAlternatif: {
    ...theme,
    primaire: "#9db5e6",
    surPrimaire: "#14171f",
    secondaire: "#c2b8a6",
    fond: "#14171f",
    texte: "#efe7d6",
    panneau: "#1b1f29",
    bleu: "#9db5e6",
    surBleu: "#14171f",
    bande: "#1d3366",
    rouge: "#e3876d",
    rougeAplat: "#e3876d",
    note: "#e3876d",
  },

  images: {
    illustration1: "", illustration2: "", illustration3: "", illustration4: "",
    assiette1: "", assiette2: "", dujour: "",
    saison1: "", saison2: "", saison3: "",
    cave1: "", cave2: "", cave3: "",
    maison1: "", maison2: "",
    prive1: "", prive2: "",
    galerie: [],
  },

  reservationUrl: "",

  infos: {
    adresse: "Rue des Martyrs, 75009 Paris",
    telephone: "01 48 00 00 00",
    email: "",
    metro: "Saint-Georges ou Pigalle",
    horaires: [
      { jour: "Lundi", heures: "Fermé" },
      { jour: "Mardi – Vendredi", heures: "12 h – 14 h 30 · 19 h – 23 h" },
      { jour: "Samedi", heures: "12 h – 15 h · 19 h – 23 h 30" },
      { jour: "Dimanche", heures: "12 h – 16 h" },
    ],
    googleMapsEmbed: "https://maps.google.com/maps?q=Rue%20des%20Martyrs%2075009%20Paris&output=embed",
  },

  reseaux: { instagram: "", facebook: "" },

  avis: { items: [] },

  // Pilotés par le back-office (blocs) ; vides par défaut dans la démo.
  annonce: null,
  boutons: [],
  privatisation: null,
  faq: [],
  presse: [],
  cuvees: [],

  contenu: {
    fr: {
      nav: {
        accueil: "Accueil", carte: "La carte", cave: "La cave", maison: "La maison",
        galerie: "Galerie", privatiser: "Privatiser", infos: "Infos",
        reserver: "Réserver", reserverTable: "Réserver une table", menu: "Ouvrir le menu", fermer: "Fermer le menu",
        langue: "Langue", nuit: "Passer en mode soir", jour: "Passer en mode jour",
      },
      hero: {
        surtitre: "Bistrot parisien",
        titre: "Le Vaisselier",
        label: "bistrot · Paris 9ᵉ",
        // Sert au titre de l'onglet et à la description pour les moteurs.
        sousTitre: "Bistrot parisien de la rue des Martyrs depuis 1928 : cuisine de grand-mère, vins de vignerons et trois cents assiettes de faïence au mur.",
        legende: "Cuisine de grand-mère, vins de copains, et toute la vaisselle au mur.",
        // Écrit sur le bord de la grande assiette, qui tourne lentement.
        marli: "Le Vaisselier · bistrot depuis 1928 · rue des Martyrs · ",
        voirCarte: "Voir la carte",
      },
      // Les quatre petites assiettes sous l'accueil, qui mènent aux pages.
      service: {
        titre: "Accès rapides",
        reserver: { titre: "Réserver", texte: "tirez une chaise" },
        carte: { titre: "La carte", texte: "pour toute la table" },
        cave: { titre: "La cave", texte: "vins de copains" },
        venir: { titre: "Venir", texte: "rue des Martyrs" },
      },
      // La frise de faïence qui défile : les horaires (lus dans les infos)
      // et ces phrases.
      frise: ["Tout est fait maison", "Le pot lyonnais pour la table", "Le dimanche, la grande table"],
      duJour: {
        etiquette: "Le plat du jour",
        titre: ["La blanquette", "de Mamie Jeanne"],
        texte: "Veau de lait mijoté trois heures, carottes fondantes, champignons de Paris et riz pilaf. La recette n'a pas bougé depuis l'ouverture, la casserole non plus.",
        prix: "21 €",
      },
      classiques: {
        titre: ["Les classiques", "de la maison"],
        plats: [
          { nom: "Œufs mayo", prix: "7 €", texte: "Œufs bio, mayonnaise montée à la main, ciboulette." },
          { nom: "Bœuf bourguignon", prix: "24 €", texte: "Mijoté au vin de Bourgogne, lardons, purée maison." },
          { nom: "Île flottante", prix: "9 €", texte: "Crème anglaise vanille, caramel, pralines roses." },
        ],
        bouton: "Toute la carte",
      },
      arcades: {
        titre: ["Une maison", "de 1928"],
        legende: "Les trois panneaux peints de la salle, restaurés en 2019 par un atelier de Gien.",
        noms: ["Le marché", "Les vendanges", "La Seine"],
      },
      caveAccueil: {
        titre: ["La cave,", "sans chichis"],
        texte: "Cent vingt bouteilles de vignerons qu'on connaît par leur prénom, une dizaine au verre, et le pot lyonnais pour les grandes tablées.",
        carton: "Les bouteilles du moment",
        bouton: "Toute la cave",
      },
      mur: {
        titre: ["Le mur", "d'assiettes"],
        texte: "Chaque habitué en a rapporté une. Les nôtres, ce sont aussi celles qu'on sert.",
        bouton: "Toute la galerie",
      },
      horaires: { titre: ["Ouvert", "midi et soir"] },
      presseTitre: "On en parle",
      avisTitre: "Ils sont venus",
      nappe: {
        titre: ["À table", "!"],
        texte: "Réservez pour le déjeuner ou le dîner ; le dimanche, venez en famille, la grande table vous attend.",
        privatiser: "Privatiser",
      },
      carte: {
        titre: "La carte",
        chapo: "Une cuisine de bistrot faite ici, du pain à la crème anglaise. Elle change un peu avec les saisons, jamais les classiques.",
        carteVide: "La carte sera bientôt disponible.",
        formules: FORMULES,
        onglets: ONGLETS,
      },
      cave: {
        titre: "La cave",
        chapo: "Cent vingt bouteilles de vignerons, choisies une à une, et toujours un pot lyonnais pour la table.",
        cuveesTitre: ["Les bouteilles", "du moment"],
        toutesLesVins: "Toute la carte des vins",
      },
      histoire: {
        titre: "La maison",
        chapo: "Un bouillon ouvrier de 1928, ses panneaux de faïence et ses trois cents assiettes au mur.",
        blocs: [
          { titre: "Les recettes de Jeanne", texte: "Jeanne a tenu les fourneaux pendant quarante ans. Ses petits-enfants ont repris la maison en gardant son cahier de recettes, taché de sauce et annoté de sa main.\nIci, on fait comme elle : le bourguignon la veille, la mayonnaise à la main, la mousse au chocolat servie à la louche." },
          { titre: "Trois cents assiettes", texte: "Chaque habitué en a rapporté une, chinée au marché aux puces ou héritée d'une grand-mère. Elles couvrent les murs de la salle, du sol au plafond.\nApportez la vôtre : on lui trouvera une place." },
        ],
      },
      galerie: { titre: "Galerie", tout: "Tout" },
      privatiser: {
        titre: "Privatiser",
        chapo: "Repas de famille, déjeuners d'équipe, anniversaires : le Vaisselier vous reçoit, dans la petite salle ou en entier.",
        devisTitre: ["Parlons", "de votre repas"],
        devisTexte: "Dites-nous la date, le nombre de convives et vos envies : on vous répond sous 48 heures.",
        devisBouton: "Demander un devis par email",
        devisSujet: "Demande de privatisation",
      },
      infos: {
        titre: "Infos & réservation",
        adresse: "Adresse", metro: "Métro", horaires: "Horaires",
        faqTitre: ["Questions", "fréquentes"], appeler: "Appeler",
      },
      pied: {
        legende: "bistrot parisien depuis 1928 · rue des Martyrs",
        droits: "Tous droits réservés", mentions: "Mentions légales", confidentialite: "Confidentialité",
      },
    },
    en: {
      nav: {
        accueil: "Home", carte: "Menu", cave: "Wine", maison: "Our story",
        galerie: "Gallery", privatiser: "Private dining", infos: "Visit",
        reserver: "Book", reserverTable: "Book a table", menu: "Open the menu", fermer: "Close the menu",
        langue: "Language", nuit: "Switch to evening mode", jour: "Switch to day mode",
      },
      hero: {
        surtitre: "Parisian bistro",
        titre: "Le Vaisselier",
        label: "bistro · Paris 9th",
        sousTitre: "Parisian bistro on the rue des Martyrs since 1928: grandmother's cooking, growers' wines and three hundred earthenware plates on the walls.",
        legende: "Grandmother's cooking, friendly wines, and all the china on the walls.",
        marli: "Le Vaisselier · bistro since 1928 · rue des Martyrs · ",
        voirCarte: "See the menu",
      },
      service: {
        titre: "Quick links",
        reserver: { titre: "Book", texte: "pull up a chair" },
        carte: { titre: "Menu", texte: "for the whole table" },
        cave: { titre: "Wine", texte: "growers we know" },
        venir: { titre: "Find us", texte: "rue des Martyrs" },
      },
      frise: ["Everything made in house", "A pot lyonnais for the table", "Sundays, the big table"],
      duJour: {
        etiquette: "Today's dish",
        titre: ["Granny Jeanne's", "blanquette"],
        texte: "Milk-fed veal simmered for three hours, melting carrots, button mushrooms and rice pilaf. The recipe hasn't changed since we opened, and neither has the pan.",
        prix: "21 €",
      },
      classiques: {
        titre: ["The house", "classics"],
        plats: [
          { nom: "Œufs mayo", prix: "7 €", texte: "Organic eggs, hand-whisked mayonnaise, chives." },
          { nom: "Bœuf bourguignon", prix: "24 €", texte: "Braised in Burgundy wine, bacon, house mash." },
          { nom: "Île flottante", prix: "9 €", texte: "Vanilla custard, caramel, pink pralines." },
        ],
        bouton: "The full menu",
      },
      arcades: {
        titre: ["A house", "from 1928"],
        legende: "The three painted panels of the dining room, restored in 2019 by a workshop in Gien.",
        noms: ["The market", "The harvest", "The Seine"],
      },
      caveAccueil: {
        titre: ["The cellar,", "no fuss"],
        texte: "A hundred and twenty bottles from growers we know by their first names, ten or so by the glass, and the pot lyonnais for big tables.",
        carton: "Bottles of the moment",
        bouton: "The whole cellar",
      },
      mur: {
        titre: ["The wall", "of plates"],
        texte: "Every regular brought one. Ours are also the ones we serve on.",
        bouton: "The whole gallery",
      },
      horaires: { titre: ["Open for", "lunch and dinner"] },
      presseTitre: "In the press",
      avisTitre: "Our guests",
      nappe: {
        titre: ["À table", "!"],
        texte: "Book for lunch or dinner; on Sundays, bring the family, the big table is waiting.",
        privatiser: "Private dining",
      },
      carte: {
        titre: "Menu",
        chapo: "Bistro cooking made here, from the bread to the custard. It shifts a little with the seasons, never the classics.",
        carteVide: "The menu will be available soon.",
        formules: FORMULES,
        onglets: ONGLETS,
      },
      cave: {
        titre: "The cellar",
        chapo: "A hundred and twenty bottles from growers, chosen one by one, and always a pot lyonnais for the table.",
        cuveesTitre: ["Bottles", "of the moment"],
        toutesLesVins: "The full wine list",
      },
      histoire: {
        titre: "Our story",
        chapo: "A workers' bouillon from 1928, its earthenware panels and its three hundred plates on the walls.",
        blocs: [
          { titre: "Jeanne's recipes", texte: "Jeanne ran the stoves for forty years. Her grandchildren took over the house and kept her recipe book, sauce-stained and annotated in her hand.\nWe do as she did: the bourguignon the day before, mayonnaise by hand, chocolate mousse served with a ladle." },
          { titre: "Three hundred plates", texte: "Every regular brought one, found at the flea market or handed down by a grandmother. They cover the walls of the dining room, floor to ceiling.\nBring yours: we'll find it a place." },
        ],
      },
      galerie: { titre: "Gallery", tout: "All" },
      privatiser: {
        titre: "Private dining",
        chapo: "Family meals, team lunches, birthdays: Le Vaisselier welcomes you, in the small room or the whole house.",
        devisTitre: ["Let's talk", "about your meal"],
        devisTexte: "Tell us the date, the number of guests and what you have in mind: we reply within 48 hours.",
        devisBouton: "Request a quote by email",
        devisSujet: "Private dining request",
      },
      infos: {
        titre: "Visit & book",
        adresse: "Address", metro: "Metro", horaires: "Opening hours",
        faqTitre: ["Frequently", "asked questions"], appeler: "Call",
      },
      pied: {
        legende: "Parisian bistro since 1928 · rue des Martyrs",
        droits: "All rights reserved", mentions: "Legal notice", confidentialite: "Privacy",
      },
    },
  },

  sections: { apropos: true, galerie: true, menu: true, avis: true },
};

export default config;
