// ============================================================
//  FICHIER DE CONFIGURATION — démo du design « étiquette de grand vin »
//  (offre Prestige, plusieurs pages, bilingue)
// ------------------------------------------------------------
//  Restaurant FICTIF : CLOS VERMEIL, restaurant et cave, Paris 7ᵉ. Pour un
//  vrai client, on part de ce design avec SES photos et SES textes, jamais
//  avec ceux-ci.
//
//  AUCUNE PHOTO ICI : toutes les images se posent depuis le back-office
//  (carrousel d'accueil, assiettes de la saison, cave, maison, espaces à
//  privatiser, galerie). Tant qu'un emplacement est vide, le site affiche
//  sa couleur de fond.
//
//  Même contrat que le modèle Prestige (textes par langue dans `contenu`,
//  carte à onglets et menus, histoire, galerie, réservation), plus les blocs
//  du back-office : annonce, boutons d'action, privatisation, questions
//  fréquentes, presse, cuvées du moment.
// ============================================================

const plat = (nom, prix, desc) => ({ nom, prix, desc });

// La carte de démonstration (le back-office la remplace) : les mêmes plats
// en français et en anglais, comme sur les cartes françaises.
const ONGLETS = [
  {
    id: "carte",
    nom: "La carte",
    note: "Cuisine de saison, produits de petits producteurs. Le menu change avec le marché.",
    categories: [
      { nom: "Pour commencer", plats: [
        plat("Huîtres Gillardeau n° 3", "24 € les six", "Mignonnette au vinaigre de Banyuls, pain de seigle."),
        plat("Œuf de poule mollet", "18 €", "Crème de cèpes, noisettes du Piémont, cresson."),
        plat("Velouté de topinambour", "16 €", "Truffe noire râpée, croûtons au beurre noisette."),
        plat("Carpaccio de Saint-Jacques", "22 €", "Agrumes, radis noir, huile de noisette."),
        plat("Foie gras de canard mi-cuit", "24 €", "Chutney de coing, brioche toastée."),
        plat("Tartare de bœuf au couteau", "19 €", "Câpres, cornichons, jaune d'œuf confit."),
      ] },
      { nom: "La mer", plats: [
        plat("Bar de ligne rôti", "38 €", "Beurre blanc au champagne, poireaux fondants."),
        plat("Sole meunière", "48 €", "Pommes de terre grenaille, citron brûlé."),
        plat("Saint-Jacques snackées", "36 €", "Purée de céleri, jus de crustacés."),
        plat("Homard bleu", "62 €", "Rôti au beurre demi-sel, linguine au corail."),
      ] },
      { nom: "La terre", plats: [
        plat("Filet de bœuf Rossini", "52 €", "Foie gras poêlé, sauce Périgueux, pommes soufflées."),
        plat("Pigeon de Bresse", "44 €", "Rôti sur l'os, betteraves, jus corsé au cassis."),
        plat("Ris de veau doré", "46 €", "Morilles à la crème, petits pois."),
        plat("Volaille fermière en deux cuissons", "34 €", "Suprême rôti, cuisse confite, purée truffée."),
        plat("Côte de veau pour deux", "96 €", "Jus réduit, gratin dauphinois, salade d'herbes."),
      ] },
      { nom: "Le potager", plats: [
        plat("Risotto Carnaroli", "29 €", "Champignons des bois, parmesan 36 mois."),
        plat("Légumes du jardin", "27 €", "Rôtis, crus et en condiment, sauce vierge."),
      ] },
      { nom: "Fromages", plats: [
        plat("Chariot de fromages affinés", "16 €", "Sélection de Quatrehomme, confiture de cerises noires."),
        plat("Comté 36 mois", "12 €", "Noix fraîches, miel de châtaignier."),
      ] },
    ],
  },
  {
    id: "dejeuner",
    nom: "Le déjeuner",
    note: "Du mardi au vendredi midi, hors jours fériés.",
    categories: [
      { nom: "Menu du marché", plats: [
        plat("Entrée, plat ou plat, dessert", "39 €", "Selon l'arrivage du matin."),
        plat("Entrée, plat et dessert", "49 €", "Avec un verre de vin choisi par la sommelière : 62 €."),
        plat("Menu enfant", "22 €", "Plat et dessert, jusqu'à 12 ans."),
      ] },
    ],
  },
  {
    id: "brunch",
    nom: "Le brunch",
    note: "Le dimanche, de 11 h à 15 h.",
    categories: [
      { nom: "Le brunch du dimanche", plats: [
        plat("Pancakes au beurre noisette", "16 €", "Sirop d'érable, beurre demi-sel, fruits rouges."),
        plat("Œufs Bénédicte", "19 €", "Jambon à l'os, sauce hollandaise, muffin maison."),
        plat("Œufs brouillés à la truffe", "24 €", "Pain de campagne grillé, ciboulette."),
        plat("Avocado toast", "15 €", "Pain au levain, œuf poché, graines torréfiées."),
        plat("Croque-madame", "18 €", "Comté, jambon blanc, béchamel, œuf au plat."),
        plat("Granola maison", "11 €", "Yaourt fermier, miel, fruits de saison."),
        plat("Viennoiseries du jour", "4 €", "Croissant, pain au chocolat, chausson."),
        plat("Formule brunch", "38 €", "Un plat, une viennoiserie, un jus pressé, une boisson chaude."),
      ] },
    ],
  },
  {
    id: "desserts",
    nom: "Les desserts",
    categories: [
      { nom: "Desserts", plats: [
        plat("Soufflé au Grand Marnier", "16 €", "Préparé à la minute, vingt minutes d'attente."),
        plat("Tarte au citron de Menton", "14 €", "Meringue brûlée, sablé breton."),
        plat("Paris-Brest", "14 €", "Praliné noisette, pâte à choux croustillante."),
        plat("Millefeuille vanille", "15 €", "Vanille de Tahiti, caramel au beurre salé."),
        plat("Fondant au chocolat", "14 €", "Grand cru 70 %, glace au lait d'amande."),
        plat("Café gourmand", "16 €", "Quatre mignardises de notre pâtissière."),
      ] },
    ],
  },
  {
    id: "vins",
    nom: "Les vins",
    note: "Plus de trois cents références. Notre sommelière vous conseille.",
    categories: [
      { nom: "Au verre (12 cl)", plats: [
        plat("Chablis premier cru, Bourgogne", "16 €", "Minéral, pierre à fusil."),
        plat("Sancerre, Loire", "14 €", "Agrumes, fleurs blanches."),
        plat("Saint-Joseph, Rhône", "15 €", "Syrah poivrée, fruits noirs."),
        plat("Pomerol, Bordeaux", "22 €", "Merlot velouté, truffe."),
        plat("Côtes de Provence rosé", "13 €", "Pâle et frais."),
        plat("Champagne brut, grand cru", "19 €", "Bulles fines, brioche."),
      ] },
      { nom: "Les blancs", plats: [
        plat("Meursault, Bourgogne", "120 €", "Beurré, noisette."),
        plat("Condrieu, Rhône", "110 €", "Abricot, violette."),
        plat("Riesling grand cru, Alsace", "78 €", "Tendu et salin."),
        plat("Savennières, Loire", "68 €", "Chenin, miel, coing."),
      ] },
      { nom: "Les rouges", plats: [
        plat("Gevrey-Chambertin, Bourgogne", "140 €", "Pinot noir, cerise noire."),
        plat("Châteauneuf-du-Pape, Rhône", "95 €", "Garrigue, épices douces."),
        plat("Saint-Julien, Bordeaux", "150 €", "Cabernet, cèdre, cassis."),
        plat("Morgon, Beaujolais", "52 €", "Gamay croquant."),
        plat("Bandol, Provence", "84 €", "Mourvèdre, cuir, olive."),
      ] },
      { nom: "Champagnes", plats: [
        plat("Brut sans année, grand cru", "110 €", "La bouteille."),
        plat("Blanc de blancs millésimé", "160 €", "Craie, agrumes confits."),
        plat("Rosé de saignée", "140 €", "Fraise des bois, épices."),
      ] },
    ],
  },
  {
    id: "cocktails",
    nom: "Cocktails",
    note: "Préparés au bar par notre barman.",
    categories: [
      { nom: "Les signatures", plats: [
        plat("Le Vermeil", "18 €", "Cognac, liqueur de poire, citron, mousse de blanc d'œuf, feuille d'or."),
        plat("Jardin du Clos", "17 €", "Gin, concombre, sureau, tonic."),
        plat("French 75", "17 €", "Gin, citron, champagne."),
        plat("Old fashioned à la truffe", "19 €", "Bourbon infusé, sucre de canne, bitter."),
        plat("Martini dry", "17 €", "Gin, vermouth sec, zeste de citron."),
        plat("Kir royal", "16 €", "Champagne, crème de cassis de Bourgogne."),
        plat("Espresso martini", "17 €", "Vodka, café serré, liqueur de café."),
        plat("Margarita", "16 €", "Tequila, triple sec, citron vert."),
      ] },
      { nom: "Sans alcool", plats: [
        plat("Jardin sans alcool", "11 €", "Concombre, sureau, citron, tonic."),
        plat("Fraîcheur des vignes", "11 €", "Jus de raisin pétillant, verveine, citron."),
        plat("Ginger fizz", "10 €", "Gingembre frais, citron vert, eau pétillante."),
        plat("Virgin mojito", "10 €", "Menthe, citron vert, sucre de canne."),
      ] },
    ],
  },
  {
    id: "boissons",
    nom: "Boissons",
    categories: [
      { nom: "Softs et jus", plats: [
        plat("Coca-Cola ou Coca-Cola Zéro", "6 €", "33 cl."),
        plat("Orangina", "6 €", "25 cl."),
        plat("Limonade artisanale", "7 €", "Citron de Menton, 33 cl."),
        plat("Jus d'orange pressé", "8 €", "Pressé minute."),
        plat("Jus de pomme de Normandie", "7 €", "Bouteille de 25 cl."),
        plat("Jus de raisin de Bourgogne", "8 €", "Bouteille de 25 cl."),
      ] },
      { nom: "Bières", plats: [
        plat("Blonde artisanale", "8 €", "Brasserie d'Île-de-France, 33 cl."),
        plat("Bière de garde ambrée", "9 €", "Nord de la France, 33 cl."),
      ] },
      { nom: "Eaux", plats: [
        plat("Eau plate ou pétillante", "7 €", "75 cl."),
      ] },
      { nom: "Boissons chaudes", plats: [
        plat("Espresso", "4 €", "Torréfaction parisienne."),
        plat("Café crème", "5,50 €", "Lait entier ou végétal."),
        plat("Thés et infusions", "6 €", "Une sélection de huit thés."),
        plat("Chocolat chaud", "7 €", "Chocolat grand cru, chantilly maison."),
      ] },
    ],
  },
  {
    id: "spiritueux",
    nom: "Spiritueux",
    note: "Servis en 4 cl.",
    categories: [
      { nom: "Whiskies", plats: [
        plat("Single malt écossais, 18 ans", "24 €", "Sherry, fruits secs."),
        plat("Whisky japonais", "22 €", "Floral, miel."),
        plat("Bourbon small batch", "16 €", "Vanille, chêne."),
      ] },
      { nom: "Eaux-de-vie et digestifs", plats: [
        plat("Cognac XO", "26 €", "Fruits confits, épices."),
        plat("Armagnac 20 ans", "22 €", "Pruneau, cacao."),
        plat("Calvados hors d'âge", "18 €", "Pomme cuite."),
        plat("Chartreuse verte", "14 €", "Plantes des Alpes."),
        plat("Poire Williams", "14 €", "Eau-de-vie d'Alsace."),
      ] },
    ],
  },
];
const FORMULES = {"titre": "Menus", "note": "Menu dégustation en six temps, servi à toute la table.", "items": [{"nom": "Menu dégustation", "prix": "98 €"}, {"nom": "Accord mets et vins", "prix": "+ 65 €"}]};

// Papier presque blanc, encre noir vert, vert bouteille, dorure. Contrastes
// mesurés dans la maquette : encre sur papier 15,6:1 ; doré sur papier
// 6,0:1 ; texte sur le vert 12,1:1 ; doré sur le vert 6,6:1.
const theme = {
  primaire: "#7a5c25",     // doré lisible sur le papier : petites capitales, prix forts
  surPrimaire: "#fcfcfa",
  secondaire: "#4f5a54",   // texte secondaire (7,2:1)
  fond: "#fcfcfa",         // le papier
  texte: "#1b2721",        // l'encre
  vert: "#1d3328",         // panneaux vert bouteille
  surVert: "#efebe2",
  or: "#c9a865",           // dorure : filets, chiffres sur le vert
  note: "#7a5c25",
  policeTitres: "'Marcellus', 'Times New Roman', serif",
  policeTexte: "'Spectral', Georgia, serif",
};

const config = {
  template: "prestige",
  design: "clos-vermeil",

  nom: "Clos Vermeil",
  logo: null,
  restaurantId: "clos-vermeil",

  theme,
  themeDefaut: "clair",
  themeAlternatif: {
    ...theme,
    primaire: "#d4b878",   // 9,2:1 sur le fond sombre
    surPrimaire: "#111814",
    secondaire: "#aab3ad",
    fond: "#111814",
    texte: "#ece7dc",
    vert: "#1a2a22",
    surVert: "#ece7dc",
    note: "#d4b878",
  },

  images: {
    carrousel1: "", carrousel2: "", carrousel3: "", carrousel4: "", carrousel5: "",
    saison1: "", saison2: "", saison3: "",
    cave1: "", cave2: "", cave3: "",
    maison1: "", maison2: "",
    prive1: "", prive2: "",
    galerie: [],
  },

  reservationUrl: "",

  infos: {
    adresse: "Rue de Grenelle, 75007 Paris",
    telephone: "01 45 00 00 00",
    email: "",
    metro: "Solférino · Rue du Bac",
    horaires: [
      { jour: "Lundi", heures: "Fermé" },
      { jour: "Mardi – Vendredi", heures: "12 h – 14 h 30 · 19 h 30 – 22 h 30" },
      { jour: "Samedi", heures: "19 h 30 – 23 h" },
      { jour: "Dimanche", heures: "Brunch 11 h – 15 h" },
    ],
    googleMapsEmbed: "https://maps.google.com/maps?q=Rue%20de%20Grenelle%2075007%20Paris&output=embed",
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
        galerie: "Galerie", privatiser: "Privatiser", infos: "Infos & réservation",
        reserver: "Réserver", reserverTable: "Réserver une table", menu: "Menu", fermer: "Fermer",
        langue: "Langue",
      },
      hero: {
        label: "Restaurant & cave · Paris 7ᵉ",
        titre: "Clos Vermeil",
        sousTitre: "Une cuisine de saison et trois cents vins de vignerons, servis sans façon dans une maison de quartier.",
      },
      carrousel: {
        titre: "Nos assiettes",
        precedente: "Photo précédente",
        suivante: "Photo suivante",
        legendes: [
          "Pigeon de Bresse, betteraves et cassis",
          "Bar de ligne, beurre blanc au champagne",
          "Soufflé au Grand Marnier",
          "Œufs Bénédicte du brunch",
          "La salle un soir de service",
        ],
      },
      intro: {
        titre: "Une maison de cuisine et de vin",
        textes: [
          "Au Clos Vermeil, la carte suit le marché et la cave suit les vignerons : des produits de petits producteurs, et chaque semaine des bouteilles qu'on ne trouve pas ailleurs.",
          "Le midi, un menu du marché ; le soir, la carte et un menu dégustation en six temps ; le dimanche, un brunch qui prend son temps.",
        ],
        chiffres: [
          { valeur: "300", legende: "références en cave" },
          { valeur: "6", legende: "temps au menu dégustation" },
          { valeur: "42", legende: "couverts, pas un de plus" },
        ],
      },
      saison: {
        titre: "Les assiettes de la saison",
        plats: [
          { nom: "Saint-Jacques", texte: "Purée de céleri, jus de crustacés." },
          { nom: "Bœuf Rossini", texte: "Foie gras poêlé, sauce Périgueux." },
          { nom: "Paris-Brest", texte: "Praliné noisette, choux croustillant." },
        ],
        bouton: "Voir toute la carte",
      },
      caveAccueil: {
        titre: "La cave",
        texte: "Trois cents références de vignerons, de la petite cuvée de Loire au grand cru de Bourgogne. Quinze vins au verre, renouvelés chaque semaine.",
        bouton: "Découvrir la cave",
      },
      presseTitre: "On en parle",
      avisTitre: "Ils sont venus",
      reserverBande: {
        titre: "Réserver une table",
        texte: "Du mardi au samedi, midi et soir ; le dimanche pour le brunch.",
      },
      carte: {
        titre: "La carte",
        chapo: "Huit cartes, du brunch du dimanche aux spiritueux. Toutes nos assiettes sont faites ici.",
        carteVide: "La carte sera bientôt disponible.",
        formules: FORMULES,
        onglets: ONGLETS,
      },
      cave: {
        titre: "La cave",
        chapo: "Trois cents références, choisies une à une chez les vignerons par notre sommelière.",
        cuveesTitre: "Les cuvées du moment",
        toutesLesVins: "Toute la carte des vins",
      },
      histoire: {
        titre: "La maison",
        chapo: "Une salle de quarante-deux couverts, une cuisine ouverte et une cave voûtée sous la rue.",
        blocs: [
          { titre: "La cuisine d'Antoine", texte: "Antoine a appris chez les grands, puis il a voulu une cuisine plus libre. Il travaille ce que le marché apporte le matin : poissons de petite pêche, volailles de Bresse, légumes de maraîchers d'Île-de-France. Sa règle : trois éléments dans l'assiette, pas un de plus." },
          { titre: "La cave de Clémence", texte: "Clémence a passé dix ans dans les vignes avant de passer en salle. Elle connaît chaque vigneron de sa cave, goûte chaque millésime avant de l'acheter, et vous conseille sans jargon." },
        ],
        producteursTitre: "Nos producteurs",
        producteurs: [
          { nom: "Maraîchers", lieu: "Légumes de Seine-et-Marne" },
          { nom: "Volailles", lieu: "Élevage de Bresse" },
          { nom: "Poissons", lieu: "Petite pêche de Bretagne" },
          { nom: "Fromages", lieu: "Affinés à Paris" },
        ],
      },
      galerie: { titre: "Galerie", tout: "Tout" },
      privatiser: {
        titre: "Privatiser",
        chapo: "Dîners d'affaires, anniversaires, mariages en petit comité : la maison s'adapte à votre événement.",
        devisTexte: "Décrivez-nous votre projet : date, nombre de convives, envies.",
        devisBouton: "Demander un devis par email",
        devisSujet: "Demande de privatisation",
      },
      infos: {
        titre: "Infos & réservation",
        adresse: "Adresse", metro: "Métro", horaires: "Horaires",
        faqTitre: "Questions fréquentes", appeler: "Appeler",
      },
      pied: { droits: "Tous droits réservés", mentions: "Mentions légales", confidentialite: "Confidentialité" },
    },
    en: {
      nav: {
        accueil: "Home", carte: "Menu", cave: "The cellar", maison: "The house",
        galerie: "Gallery", privatiser: "Private dining", infos: "Visit & book",
        reserver: "Book", reserverTable: "Book a table", menu: "Menu", fermer: "Close",
        langue: "Language",
      },
      hero: {
        label: "Restaurant & wine cellar · Paris 7th",
        titre: "Clos Vermeil",
        sousTitre: "Seasonal cooking and three hundred growers' wines, served simply in a neighbourhood house.",
      },
      carrousel: {
        titre: "Our plates",
        precedente: "Previous photo",
        suivante: "Next photo",
        legendes: [
          "Bresse pigeon, beetroot and blackcurrant",
          "Line-caught sea bass, champagne beurre blanc",
          "Grand Marnier soufflé",
          "Sunday brunch eggs Benedict",
          "The dining room on a busy evening",
        ],
      },
      intro: {
        titre: "A house of food and wine",
        textes: [
          "At Clos Vermeil the menu follows the market and the cellar follows the growers: produce from small farms, and every week bottles you will not find elsewhere.",
          "A market menu at lunch; the à la carte and a six-course tasting menu in the evening; a slow brunch on Sundays.",
        ],
        chiffres: [
          { valeur: "300", legende: "wines in the cellar" },
          { valeur: "6", legende: "courses in the tasting menu" },
          { valeur: "42", legende: "seats, not one more" },
        ],
      },
      saison: {
        titre: "Plates of the season",
        plats: [
          { nom: "Scallops", texte: "Celeriac purée, shellfish jus." },
          { nom: "Beef Rossini", texte: "Seared foie gras, Périgueux sauce." },
          { nom: "Paris-Brest", texte: "Hazelnut praline, crisp choux." },
        ],
        bouton: "See the full menu",
      },
      caveAccueil: {
        titre: "The cellar",
        texte: "Three hundred wines from growers, from small Loire cuvées to Burgundy grands crus. Fifteen wines by the glass, changed every week.",
        bouton: "Discover the cellar",
      },
      presseTitre: "In the press",
      avisTitre: "Our guests",
      reserverBande: {
        titre: "Book a table",
        texte: "Tuesday to Saturday, lunch and dinner; Sunday for brunch.",
      },
      carte: {
        titre: "Menu",
        chapo: "Eight menus, from Sunday brunch to spirits. Dish names stay in French, as on every French menu.",
        carteVide: "The menu will be available soon.",
        formules: FORMULES,
        onglets: ONGLETS,
      },
      cave: {
        titre: "The cellar",
        chapo: "Three hundred wines, chosen one by one from the growers by our sommelière.",
        cuveesTitre: "Wines of the moment",
        toutesLesVins: "The full wine list",
      },
      histoire: {
        titre: "The house",
        chapo: "A forty-two-seat dining room, an open kitchen and a vaulted cellar beneath the street.",
        blocs: [
          { titre: "Antoine's kitchen", texte: "Antoine trained in great kitchens, then wanted a freer cuisine. He cooks what the market brings in the morning: small-boat fish, Bresse poultry, vegetables from Île-de-France growers. His rule: three elements on the plate, not one more." },
          { titre: "Clémence's cellar", texte: "Clémence spent ten years in the vineyards before moving to the dining room. She knows every grower in her cellar, tastes every vintage before buying it, and advises you without jargon." },
        ],
        producteursTitre: "Our producers",
        producteurs: [
          { nom: "Vegetables", lieu: "Seine-et-Marne growers" },
          { nom: "Poultry", lieu: "Bresse farms" },
          { nom: "Fish", lieu: "Small-boat fishing, Brittany" },
          { nom: "Cheese", lieu: "Aged in Paris" },
        ],
      },
      galerie: { titre: "Gallery", tout: "All" },
      privatiser: {
        titre: "Private dining",
        chapo: "Business dinners, birthdays, intimate weddings: the house adapts to your event.",
        devisTexte: "Tell us about your plans: date, number of guests, wishes.",
        devisBouton: "Request a quote by email",
        devisSujet: "Private dining request",
      },
      infos: {
        titre: "Visit & book",
        adresse: "Address", metro: "Metro", horaires: "Opening hours",
        faqTitre: "Frequently asked questions", appeler: "Call",
      },
      pied: { droits: "All rights reserved", mentions: "Legal notice", confidentialite: "Privacy" },
    },
  },

  sections: { apropos: true, galerie: true, menu: true, avis: true },
};

export default config;
