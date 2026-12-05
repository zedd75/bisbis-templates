// ============================================================
//  FICHIER DE CONFIGURATION — démo du design « rótulo peint à la main »
//  (offre Prestige, plusieurs pages, bilingue)
// ------------------------------------------------------------
//  Restaurant FICTIF : LA MADRUGADA, cantina mexicaine et bar à mezcal,
//  Paris 10ᵉ. Pour un vrai client, on part de ce design avec SES photos et
//  SES textes, jamais avec ceux-ci.
//
//  AUCUNE PHOTO ICI : toutes les images se posent depuis le back-office
//  (carrousel d'accueil et ses vignettes, assiettes en vedette, mezcal,
//  maison, espaces à privatiser, galerie). Tant qu'un emplacement est vide,
//  le site affiche sa couleur de fond.
//
//  Même contrat que le modèle Prestige (textes par langue dans `contenu`,
//  carte à onglets et formules, histoire, galerie, réservation), plus les
//  blocs du back-office : annonce, boutons d'action, privatisation,
//  questions fréquentes, presse, cuvées du moment (ici, les mezcals).
// ============================================================

const plat = (nom, prix, desc) => ({ nom, prix, desc });

// La carte de démonstration (le back-office la remplace).
const ONGLETS = [
  {
    id: "cuisine",
    nom: "La cuisine",
    note: "Tortillas de maïs bleu et jaune, nixtamalisé et pressé ici. Sans gluten sur demande.",
    categories: [
      { nom: "Antojitos", plats: [
        plat("Guacamole au molcajete", "12 €", "Avocat écrasé minute, piment serrano, citron vert, totopos chauds."),
        plat("Esquites", "8 €", "Maïs grillé, mayonnaise au citron vert, fromage cotija, piment."),
        plat("Ceviche de daurade", "15 €", "Citron vert, piment habanero, mangue, oignon rouge, tostada."),
        plat("Quesadilla de huitlacoche", "11 €", "Champignon du maïs, fromage d'Oaxaca, epazote. Végé."),
        plat("Tostadas de tinga", "10 €", "Poulet effiloché au chipotle, haricots noirs, crème, avocat."),
        plat("Totopos et trois salsas", "7 €", "Verde, roja et macha, de la plus douce à la plus forte."),
      ] },
      { nom: "Tacos, par trois", plats: [
        plat("Al pastor", "13 €", "Porc mariné aux piments guajillo, ananas rôti, coriandre."),
        plat("Carnitas", "13 €", "Porc confit dans son gras, salsa verde, oignon, radis."),
        plat("Cochinita pibil", "14 €", "Porc au rocou cuit en feuille de bananier, oignons roses."),
        plat("Birria et son consommé", "16 €", "Bœuf braisé aux piments, fromage fondu, bouillon à tremper."),
        plat("Pescado Baja", "14 €", "Poisson frit en tempura, chou, crème au chipotle, citron vert."),
        plat("Champignons al ajillo", "12 €", "Pleurotes à l'ail et au piment, haricots noirs, queso fresco. Végé."),
        plat("Barbacoa d'agneau", "15 €", "Épaule cuite douze heures en feuille d'agave, salsa borracha."),
      ] },
      { nom: "Grandes assiettes", plats: [
        plat("Mole poblano", "24 €", "Volaille fermière, sauce aux vingt-six ingrédients, sésame, riz rouge."),
        plat("Tlayuda d'Oaxaca", "21 €", "Grande tortilla croustillante, haricots, tasajo, quesillo, avocat."),
        plat("Enchiladas verdes", "19 €", "Poulet, sauce tomatillo, crème, oignon, fromage gratiné."),
        plat("Carne asada pour deux", "48 €", "Bavette grillée au charbon, cebollitas, guacamole, tortillas à volonté."),
        plat("Chile relleno", "20 €", "Piment poblano farci au fromage, sauce tomate rôtie. Végé."),
      ] },
      { nom: "À côté", plats: [
        plat("Haricots noirs refritos", "5 €", ""),
        plat("Riz rouge à la tomate", "5 €", ""),
        plat("Tortillas en plus, les six", "3 €", ""),
      ] },
    ],
  },
  {
    id: "dimanche",
    nom: "Le dimanche",
    note: "Le dimanche, de 12 h à 17 h : la comida familiale, comme chez la grand-mère.",
    categories: [
      { nom: "La comida du dimanche", plats: [
        plat("Chilaquiles rojos", "15 €", "Totopos mijotés en sauce, œuf au plat, crème, avocat."),
        plat("Huevos rancheros", "14 €", "Deux œufs, tortillas, salsa ranchera, haricots noirs."),
        plat("Pozole rojo", "17 €", "Bouillon de porc au maïs blanc, radis, origan, tostadas."),
        plat("Tamales du jour", "12 €", "Deux tamales cuits en feuille de maïs, selon l'humeur de la cuisine."),
        plat("Formule du dimanche", "28 €", "Un plat, un pan dulce, un jus pressé et un café de olla."),
      ] },
    ],
  },
  {
    id: "desserts",
    nom: "Les desserts",
    note: "",
    categories: [
      { nom: "Desserts", plats: [
        plat("Churros", "9 €", "Sucre à la cannelle, chocolat chaud épais pour tremper."),
        plat("Tres leches", "9 €", "Biscuit imbibé de trois laits, crème fouettée, fraises."),
        plat("Flan à la cajeta", "8 €", "Crème renversée au caramel de lait de chèvre."),
        plat("Paleta du jour", "6 €", "Glace à l'eau sur bâton : mangue-piment ou hibiscus."),
        plat("Café de olla et pan dulce", "7 €", "Café à la cannelle et au piloncillo, brioche concha."),
      ] },
    ],
  },
  {
    id: "mezcal",
    nom: "Mezcal & agaves",
    note: "Servis en copita de 4 cl, avec orange et sel de ver. Demandez la planche de dégustation.",
    categories: [
      { nom: "Mezcals", plats: [
        plat("Espadín ensamble, maison", "11 €", "Fumé, fruits jaunes. Santiago Matatlán."),
        plat("Tobalá", "16 €", "Agave sauvage, floral et minéral."),
        plat("Tepeztate", "19 €", "Agave de falaise, poivre vert, piment."),
        plat("Madrecuixe", "17 €", "Herbacé, terre mouillée."),
        plat("Pechuga", "21 €", "Distillé avec fruits et épices, rond et doux."),
        plat("Planche de dégustation", "29 €", "Trois mezcals de 2 cl choisis par Ramón."),
      ] },
      { nom: "Tequilas et autres agaves", plats: [
        plat("Tequila blanco", "10 €", "Agave bleu des hauts plateaux."),
        plat("Tequila reposado", "12 €", "Huit mois en fût, vanille et poivre."),
        plat("Tequila añejo", "15 €", "Deux ans en fût de chêne."),
        plat("Raicilla", "14 €", "Jalisco, fruits tropicaux, sel."),
        plat("Sotol", "13 €", "Chihuahua, herbes sèches, eucalyptus."),
      ] },
    ],
  },
  {
    id: "cocktails",
    nom: "Cocktails",
    note: "",
    categories: [
      { nom: "Les classiques", plats: [
        plat("Margarita", "12 €", "Tequila, triple sec, citron vert, sel."),
        plat("Paloma", "12 €", "Tequila, pamplemousse, citron vert, eau pétillante."),
        plat("Mezcal mule", "13 €", "Mezcal, gingembre, citron vert, concombre."),
        plat("Oaxaca old fashioned", "14 €", "Mezcal, tequila reposado, agave, bitter chocolat."),
        plat("Michelada", "10 €", "Bière, citron vert, sauce piquante, bord épicé."),
      ] },
      { nom: "Les créations", plats: [
        plat("La Madrugada", "14 €", "Mezcal, hibiscus, piment ancho, citron vert, mousse."),
        plat("Tepache spritz", "12 €", "Ananas fermenté maison, apéritif amer, prosecco."),
        plat("Jardín", "13 €", "Tequila, concombre, coriandre, jalapeño."),
      ] },
      { nom: "Sans alcool", plats: [
        plat("Paloma sin", "8 €", "Pamplemousse, citron vert, sirop d'agave, eau pétillante."),
        plat("Jamaica fizz", "8 €", "Hibiscus, gingembre, citron vert."),
        plat("Tepache sin", "7 €", "Ananas fermenté, cannelle, eau pétillante."),
        plat("Pepino", "8 €", "Concombre, menthe, citron vert, tonic."),
      ] },
    ],
  },
  {
    id: "bieres",
    nom: "Bières & vins",
    note: "",
    categories: [
      { nom: "Bières pression", plats: [
        plat("Blonde mexicaine", "4 € · 8 €", "20 cl · 50 cl. Légère, servie avec citron vert."),
        plat("Ambrée de type Vienna", "4,50 € · 9 €", "20 cl · 50 cl. Caramel, céréale grillée."),
        plat("IPA de Paris", "5 € · 9,50 €", "20 cl · 50 cl. Brasserie du quartier."),
      ] },
      { nom: "Bières en bouteille", plats: [
        plat("Blonde légère", "7 €", "35,5 cl."),
        plat("Brune de Mexico", "7,50 €", "35,5 cl."),
      ] },
      { nom: "Vins", plats: [
        plat("Blanc, Basse-Californie", "7 € · 36 €", "Verre de 12 cl · bouteille. Chenin, frais et salin."),
        plat("Rouge, Valle de Guadalupe", "8 € · 40 €", "Verre de 12 cl · bouteille. Tempranillo, épices."),
        plat("Orange, Languedoc", "8 € · 38 €", "Verre de 12 cl · bouteille. Macération, abricot."),
        plat("Rosé pétillant naturel", "9 € · 44 €", "Verre de 12 cl · bouteille."),
      ] },
    ],
  },
  {
    id: "sans-alcool",
    nom: "Sans alcool",
    note: "",
    categories: [
      { nom: "Aguas frescas", plats: [
        plat("Horchata", "5 €", "Riz, cannelle, vanille. Le grand verre."),
        plat("Jamaica", "5 €", "Infusion d'hibiscus glacée."),
        plat("Tamarindo", "5 €", "Tamarin, sucre de canne."),
      ] },
      { nom: "Softs et jus", plats: [
        plat("Coca-Cola ou Coca-Cola Zéro", "5 €", "33 cl."),
        plat("Soda mexicain aux fruits", "5,50 €", "Mandarine, citron vert ou tamarin, 37 cl."),
        plat("Jus d'orange pressé", "6 €", ""),
        plat("Jus de mangue", "5 €", ""),
        plat("Limonade au citron vert", "5 €", "Faite minute."),
        plat("Eau plate ou pétillante", "6 €", "75 cl."),
      ] },
      { nom: "Boissons chaudes", plats: [
        plat("Café de olla", "4 €", "Cannelle et piloncillo."),
        plat("Espresso", "2,50 €", ""),
        plat("Chocolat chaud d'Oaxaca", "5 €", "Chocolat à la pierre, à l'eau ou au lait."),
      ] },
    ],
  },
  {
    id: "spiritueux",
    nom: "Spiritueux",
    note: "Servis en 4 cl.",
    categories: [
      { nom: "Rhums", plats: [
        plat("Rhum blanc agricole", "9 €", ""),
        plat("Rhum ambré du Guatemala", "12 €", ""),
        plat("Rhum vieux, 12 ans", "15 €", ""),
      ] },
      { nom: "Whiskies et digestifs", plats: [
        plat("Whisky de maïs mexicain", "13 €", ""),
        plat("Bourbon", "11 €", ""),
        plat("Liqueur de café", "8 €", ""),
        plat("Xtabentún", "9 €", "Liqueur de miel et d'anis du Yucatán."),
      ] },
    ],
  },
];

const FORMULES = {
  titre: "Formules",
  note: "La taquiza : guacamole, deux antojitos, six tacos au choix et un dessert, par personne, pour toute la table.",
  items: [
    { nom: "La taquiza, à partager", prix: "34 €" },
    { nom: "Taquiza et un mezcal", prix: "44 €" },
    { nom: "Menu enfant", prix: "14 €" },
  ],
};

// Mur de nuit charbon, peinture crème, jaune chrome, vermillon. Contrastes
// mesurés dans la maquette : crème sur charbon 15,3:1 ; jaune sur charbon
// 10,3:1 ; charbon sur jaune 10,1:1 ; charbon sur vermillon 4,9:1.
const theme = {
  primaire: "#f2b632",     // jaune lisible sur le mur : prix, titres de catégories
  surPrimaire: "#1a120d",
  secondaire: "#cbbba1",   // texte secondaire (10,0:1)
  fond: "#16110e",         // le mur de nuit
  texte: "#f4e7cf",        // la peinture crème
  panneau: "#211a15",      // un ton plus clair : panneaux, onglets
  cromo: "#f2b632",        // aplat jaune chrome
  bermellon: "#e5512f",    // aplat vermillon, ombre des lettres
  bermellonTexte: "#ff8264",
  surAplat: "#1a120d",     // texte sur le jaune et le vermillon
  rosa: "#c8215f",         // rose mexicain : le mur du chapitre de la nuit
  surRosa: "#fff4e4",      // texte sur le rose (5,4:1)
  note: "#f2b632",
  policeTitres: "'Ultra', 'Rockwell Extra Bold', serif",
  policeTexte: "'Schibsted Grotesk', system-ui, sans-serif",
};

const config = {
  template: "prestige",
  design: "la-madrugada",

  nom: "La Madrugada",
  logo: null,
  restaurantId: "la-madrugada",

  theme,
  themeDefaut: "sombre",
  // Le mode jour : le mur passé à la chaux, les lettres deviennent charbon.
  themeAlternatif: {
    ...theme,
    primaire: "#7d5200",   // ocre lisible sur la chaux (5,6:1)
    surPrimaire: "#f2e8d7",
    secondaire: "#57483a",
    fond: "#f2e8d7",
    texte: "#1f1712",
    panneau: "#e9dcc5",
    bermellonTexte: "#b0301a",
    note: "#7d5200",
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
    adresse: "Rue des Vinaigriers, 75010 Paris",
    telephone: "01 42 00 00 00",
    email: "",
    metro: "Jacques Bonsergent",
    horaires: [
      { jour: "Lundi", heures: "Fermé" },
      { jour: "Mardi – Jeudi", heures: "18 h – 1 h" },
      { jour: "Vendredi – Samedi", heures: "18 h – 2 h" },
      { jour: "Dimanche", heures: "12 h – 17 h" },
    ],
    googleMapsEmbed: "https://maps.google.com/maps?q=Rue%20des%20Vinaigriers%2075010%20Paris&output=embed",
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
        accueil: "Accueil", carte: "La carte", cave: "Le mezcal", maison: "La maison",
        galerie: "Galerie", privatiser: "Privatiser", infos: "Infos",
        reserver: "Réserver", reserverTable: "Réserver une table", menu: "Menu", fermer: "Fermer",
        langue: "Langue", nuit: "Passer en mode nuit", jour: "Passer en mode jour",
      },
      hero: {
        surtitre: "La",
        titre: "Madrugada",
        label: "Cantina & mezcalería · Paris 10ᵉ",
        // Sert au titre de l'onglet et à la description pour les moteurs.
        sousTitre: "Cantina mexicaine et bar à mezcal au bord du canal Saint-Martin : tortillas pressées à la main, quarante mezcals, des plats à partager.",
        voirCarte: "Voir la carte",
      },
      carrousel: {
        titre: "La Madrugada, le soir",
        choisir: "Choisir la photo",
        legendes: [
          "La salle, un soir de semaine",
          "Tacos al pastor, tranchés à la broche",
          "Le comptoir : quarante mezcals",
          "Tout se partage, au milieu de la table",
          "Vendredi et samedi, la piste dès 22 h",
        ],
      },
      intro: {
        titre: "Tacos, mezcal et la nuit devant soi.",
        textes: [
          "Une cantina comme on en trouve à Oaxaca, posée au bord du canal : des tortillas pressées à la main toute la soirée, un comptoir de quarante mezcals, et des plats qu'on pose au milieu de la table.",
          "La cuisine sert jusqu'à 23 h 30. Le vendredi et le samedi, les tables se poussent et la musique monte.",
        ],
        histoire: "Notre histoire",
        // La phrase d'accueil : les mots entre [[ ]] sont surlignés au pinceau.
        accroche: "Une cantina d'Oaxaca posée au bord du canal : des [[tortillas pressées à la main]], un comptoir de [[quarante mezcals]], des plats qu'on pose au milieu de la table et, le week-end, [[la musique qui monte]].",
        reserver: "Réserver une table",
        privatiser: "Privatiser",
      },
      // Le ruban qui défile : les horaires (lus dans les infos) et ces phrases.
      ruban: ["Tortillas pressées à la main", "Quarante mezcals au comptoir"],
      // Trois chapitres, chacun sur son mur : un titre géant, une photo posée
      // depuis le back-office qui monte par-dessus, une enseigne en tôle.
      chapitres: [
        {
          id: "comal", couleur: "charbon", titre: ["Le", "comal"], photo: "maison1",
          enseigne: "Tout se partage",
          textes: [
            "Les tortillas sortent du comal toute la soirée, pressées à la main avec le maïs nixtamalisé le matin même.",
            "On commande large, on pose tout au milieu de la table et on repasse les plats : comptez trois ou quatre assiettes pour deux.",
          ],
          tampon: "Hecho a mano · todos los días · ",
        },
        {
          id: "comptoir", couleur: "vermillon", titre: ["Le", "comptoir"], photo: "cave1",
          enseigne: "Quarante mezcals",
          textes: [
            "Des distillateurs de village, des agaves sauvages, des lots de quelques centaines de bouteilles.",
            "Ramón vous fait goûter avant de servir, à la copita, avec une tranche d'orange et le sel de ver.",
          ],
          tampon: "Mezcal de pueblo · copita · ",
        },
        {
          id: "piste", couleur: "rosa", titre: ["La", "piste"], photo: "carrousel5",
          enseigne: "Vendredi et samedi",
          textes: [
            "Vers 22 h, les tables se poussent contre les murs peints et la musique monte : cumbia, son jarocho et DJ jusqu'à 2 h.",
            "La cuisine sert jusqu'à 23 h 30 : le dîner glisse tout seul vers la piste.",
          ],
          tampon: "Hasta la madrugada · ",
        },
      ],
      bandePhotos: { titre: "La cantina en images", bouton: "Toute la galerie" },
      privatiserAppel: {
        titre: "Votre soirée, notre cantina",
        texte: "Anniversaire, pot de départ, soirée d'équipe : on compose la salle, la taquiza et la musique autour de vous.",
        bouton: "Privatiser la cantina",
        badge: "Privatiser · La Madrugada · ",
      },
      vedettes: {
        titre: "Ce soir au comptoir",
        texte: "Trois assiettes que la maison fait depuis le premier jour. Toute la carte change un peu avec le marché.",
        plats: [
          { nom: "Tacos al pastor", prix: "13 €", texte: "Porc mariné aux piments, ananas rôti, coriandre, oignon. Les trois." },
          { nom: "Mole poblano", prix: "24 €", texte: "Volaille fermière, sauce aux vingt-six ingrédients, sésame, riz rouge." },
          { nom: "Churros", prix: "9 €", texte: "Sucre à la cannelle, chocolat chaud épais pour tremper." },
        ],
        bouton: "Toute la carte",
      },
      caveAccueil: {
        titre: "Quarante mezcals, servis à la copita.",
        texte: "Des distillateurs de village, des agaves sauvages, des lots de quelques centaines de bouteilles. Ramón vous fait goûter avant de servir.",
        bouton: "Le comptoir à mezcal",
      },
      horaires: { etiquette: "Abierto", titre: "Tous les soirs, sauf lundi" },
      presseTitre: "On en parle",
      avisTitre: "Ils sont venus",
      reserverBande: {
        titre: "¡Nos vemos!",
        texte: "Réservez pour dîner, ou passez prendre un verre au comptoir : on garde toujours des places pour ceux qui arrivent sans prévenir.",
        privatiser: "Privatiser la cantina",
      },
      carte: {
        titre: "La carte",
        chapo: "Tout est fait ici, des tortillas au mole. On commande large et on partage : comptez trois ou quatre assiettes pour deux.",
        carteVide: "La carte sera bientôt disponible.",
        formules: FORMULES,
        onglets: ONGLETS,
      },
      cave: {
        titre: "Le mezcal",
        chapo: "Quarante références de petits palenques d'Oaxaca, de Durango et du Michoacán. Chaque bouteille a son village, son maestro et son agave.",
        cuveesTitre: "Les mezcals du moment",
        toutesLesVins: "Toute la carte des agaves",
        gestesTitre: "Comment le boire",
        gestes: [
          { titre: "Respirer d'abord", texte: "Le mezcal se sent avant de se boire : approchez le verre, attendez." },
          { titre: "Embrasser, pas avaler", texte: "Une petite gorgée qu'on garde un instant en bouche. On dit « un beso »." },
          { titre: "L'orange et le sel", texte: "Entre deux gorgées, une tranche d'orange trempée dans le sel de ver." },
        ],
      },
      histoire: {
        titre: "La maison",
        chapo: "Une ancienne quincaillerie du canal Saint-Martin, repeinte à la main, du sol au plafond.",
        blocs: [
          { titre: "La cuisine d'Inés", texte: "Inés a grandi à Puebla, entre les marmites de mole de sa tante. À Paris, elle a d'abord fait des tacos sur les marchés, le dimanche matin, avant d'ouvrir La Madrugada.\nLe maïs arrive du Mexique et se nixtamalise ici, chaque matin. Le reste vient des maraîchers d'Île-de-France : les piments, eux, poussent dans une ferme du Val-d'Oise." },
          { titre: "Le comptoir de Ramón", texte: "Ramón voyage deux fois par an dans les villages d'Oaxaca pour choisir ses mezcals, chez des maestros qui distillent comme leur père.\nAu comptoir, il raconte chaque bouteille et fait goûter avant de servir. Les enseignes de la salle ont été peintes par un rotulista venu de Mexico pour l'ouverture." },
        ],
        devise: ["Hecho a mano,", "todos los días."],
        deviseTraduction: "Fait à la main, tous les jours : la devise peinte au-dessus du comptoir.",
      },
      galerie: { titre: "Galerie", tout: "Tout" },
      privatiser: {
        titre: "Privatiser",
        chapo: "Anniversaires, pots de départ, soirées d'équipe : la cantina se privatise, en partie ou en entier, avec la taquiza et le comptoir à mezcal.",
        devisTitre: "Parlons de votre soirée",
        devisTexte: "Dites-nous la date, le nombre d'invités et l'idée : on vous répond sous 48 heures avec une proposition.",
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
        accueil: "Home", carte: "Menu", cave: "Mezcal", maison: "Our story",
        galerie: "Gallery", privatiser: "Private hire", infos: "Visit",
        reserver: "Book", reserverTable: "Book a table", menu: "Menu", fermer: "Close",
        langue: "Language", nuit: "Switch to night mode", jour: "Switch to day mode",
      },
      hero: {
        surtitre: "La",
        titre: "Madrugada",
        label: "Cantina & mezcal bar · Paris 10th",
        sousTitre: "Mexican cantina and mezcal bar on the Canal Saint-Martin: hand-pressed tortillas, forty mezcals, dishes to share.",
        voirCarte: "See the menu",
      },
      carrousel: {
        titre: "La Madrugada at night",
        choisir: "Choose a photo",
        legendes: [
          "The dining room on a weeknight",
          "Tacos al pastor, carved from the spit",
          "The bar: forty mezcals",
          "Everything is shared, in the middle of the table",
          "Friday and Saturday, dancing from 10 pm",
        ],
      },
      intro: {
        titre: "Tacos, mezcal and the whole night ahead.",
        textes: [
          "A cantina like the ones in Oaxaca, right by the canal: tortillas pressed by hand all evening, a bar of forty mezcals, and dishes set down in the middle of the table.",
          "The kitchen serves until 11.30 pm. On Fridays and Saturdays, the tables are pushed aside and the music goes up.",
        ],
        histoire: "Our story",
        accroche: "An Oaxacan cantina right by the canal: [[hand-pressed tortillas]], a bar of [[forty mezcals]], dishes set down in the middle of the table and, at weekends, [[the music going up]].",
        reserver: "Book a table",
        privatiser: "Private hire",
      },
      ruban: ["Hand-pressed tortillas", "Forty mezcals at the bar"],
      chapitres: [
        {
          id: "comal", couleur: "charbon", titre: ["The", "comal"], photo: "maison1",
          enseigne: "Everything is shared",
          textes: [
            "Tortillas come off the comal all evening, pressed by hand from corn nixtamalised that very morning.",
            "Order plenty, set everything in the middle of the table and pass the dishes round: three or four plates for two.",
          ],
          tampon: "Hecho a mano · todos los días · ",
        },
        {
          id: "comptoir", couleur: "vermillon", titre: ["The", "bar"], photo: "cave1",
          enseigne: "Forty mezcals",
          textes: [
            "Village distillers, wild agaves, batches of a few hundred bottles.",
            "Ramón lets you taste before he pours, in a copita, with a slice of orange and worm salt.",
          ],
          tampon: "Mezcal de pueblo · copita · ",
        },
        {
          id: "piste", couleur: "rosa", titre: ["The", "floor"], photo: "carrousel5",
          enseigne: "Friday and Saturday",
          textes: [
            "Around 10 pm the tables are pushed against the painted walls and the music goes up: cumbia, son jarocho and DJs until 2 am.",
            "The kitchen serves until 11.30 pm: dinner slides straight onto the dance floor.",
          ],
          tampon: "Hasta la madrugada · ",
        },
      ],
      bandePhotos: { titre: "The cantina in pictures", bouton: "The whole gallery" },
      privatiserAppel: {
        titre: "Your night, our cantina",
        texte: "Birthday, leaving drinks, team night: we shape the room, the taquiza and the music around you.",
        bouton: "Hire the cantina",
        badge: "Private hire · La Madrugada · ",
      },
      vedettes: {
        titre: "Tonight at the counter",
        texte: "Three dishes the house has made since day one. The whole menu shifts a little with the market.",
        plats: [
          { nom: "Tacos al pastor", prix: "13 €", texte: "Chilli-marinated pork, roasted pineapple, coriander, onion. Three of them." },
          { nom: "Mole poblano", prix: "24 €", texte: "Free-range chicken, twenty-six-ingredient sauce, sesame, red rice." },
          { nom: "Churros", prix: "9 €", texte: "Cinnamon sugar, thick hot chocolate for dipping." },
        ],
        bouton: "The full menu",
      },
      caveAccueil: {
        titre: "Forty mezcals, served in a copita.",
        texte: "Village distillers, wild agaves, batches of a few hundred bottles. Ramón lets you taste before he pours.",
        bouton: "The mezcal bar",
      },
      horaires: { etiquette: "Abierto", titre: "Every night except Monday" },
      presseTitre: "In the press",
      avisTitre: "Our guests",
      reserverBande: {
        titre: "¡Nos vemos!",
        texte: "Book for dinner, or drop in for a drink at the bar: we always keep seats for walk-ins.",
        privatiser: "Hire the cantina",
      },
      carte: {
        titre: "Menu",
        chapo: "Everything is made here, from the tortillas to the mole. Order plenty and share: three or four dishes for two.",
        carteVide: "The menu will be available soon.",
        formules: FORMULES,
        onglets: ONGLETS,
      },
      cave: {
        titre: "Mezcal",
        chapo: "Forty labels from small palenques in Oaxaca, Durango and Michoacán. Every bottle has its village, its maestro and its agave.",
        cuveesTitre: "Mezcals of the moment",
        toutesLesVins: "The full agave list",
        gestesTitre: "How to drink it",
        gestes: [
          { titre: "Smell it first", texte: "Mezcal is smelled before it is drunk: bring the glass close, and wait." },
          { titre: "Kiss, don't shoot", texte: "A small sip held in the mouth for a moment. They call it \"un beso\"." },
          { titre: "Orange and salt", texte: "Between sips, a slice of orange dipped in worm salt." },
        ],
      },
      histoire: {
        titre: "Our story",
        chapo: "An old hardware shop on the Canal Saint-Martin, hand-painted from floor to ceiling.",
        blocs: [
          { titre: "Inés's kitchen", texte: "Inés grew up in Puebla, among her aunt's pots of mole. In Paris she first sold tacos at Sunday markets, before opening La Madrugada.\nThe corn comes from Mexico and is nixtamalised here every morning. Everything else comes from Île-de-France growers: the chillies grow on a farm in the Val-d'Oise." },
          { titre: "Ramón's bar", texte: "Twice a year Ramón travels to the villages of Oaxaca to choose his mezcals, from maestros who distil the way their fathers did.\nAt the bar he tells the story of every bottle and lets you taste before he pours. The signs in the room were painted by a rotulista from Mexico City for the opening." },
        ],
        devise: ["Hecho a mano,", "todos los días."],
        deviseTraduction: "Made by hand, every day: the motto painted above the bar.",
      },
      galerie: { titre: "Gallery", tout: "All" },
      privatiser: {
        titre: "Private hire",
        chapo: "Birthdays, leaving drinks, team nights: hire part of the cantina or all of it, with the taquiza and the mezcal bar.",
        devisTitre: "Tell us about your night",
        devisTexte: "Give us the date, the number of guests and the idea: we reply within 48 hours with a proposal.",
        devisBouton: "Request a quote by email",
        devisSujet: "Private hire request",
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
