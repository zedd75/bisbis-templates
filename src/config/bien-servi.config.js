// ============================================================
//  FICHIER DE CONFIGURATION — démo du design « rideau de fer » (offre Signature)
// ------------------------------------------------------------
//  Restaurant FICTIF : BIEN SERVI, bistrot et cave à manger, Paris 20ᵉ.
//  Pour un vrai client, on part de ce design avec SES photos et SES
//  textes, jamais avec ceux-ci.
//
//  AUCUNE PHOTO ICI : toutes les images du site se posent depuis le
//  back-office (logo, la salle derrière le rideau, la photo « la maison »,
//  la galerie). Tant qu'un emplacement est vide, le site affiche sa
//  couleur de fond.
//
//  Même forme de données que le modèle Signature (carte à onglets et
//  formules, galerie par sections, avis, infos, réservation, thème clair /
//  sombre), plus l'annonce et les boutons d'action pilotés par le
//  back-office. La carte est dense : six onglets, comme une vraie carte.
// ============================================================

const plat = (nom, prix, desc) => ({ nom, prix, desc });

// Acier du rideau et rose de peinture : les mêmes dans les deux modes.
// Contrastes mesurés dans la maquette : rose sur acier 5,2:1 ; acier sur
// rose 5,2:1 ; blanc sur acier 13,5:1.
const theme = {
  primaire: "#ff6fae",    // la peinture : nom géant, boutons pleins
  surPrimaire: "#2b2f33", // texte posé sur le rose
  acier: "#2b2f33",       // le rideau, l'en-tête, les infos
  surAcier: "#ffffff",
  fond: "#ffffff",        // blanc de nappe
  carte: "#eef0f1",       // fond de la carte et des sections secondaires
  texte: "#16181a",       // 18:1 sur blanc
  secondaire: "#545a60",  // 7,0:1 sur blanc
  note: "#b0124f",        // rose lisible sur blanc : mots en couleur, étoiles (7,0:1)
  policeTitres: "'Bricolage Grotesque', 'Arial Narrow', sans-serif",
  policeTexte: "'Hanken Grotesk', system-ui, sans-serif",
};

const config = {
  template: "signature",
  design: "bien-servi",

  nom: "Bien Servi",
  logo: null,
  restaurantId: "bien-servi",

  theme,
  themeDefaut: "clair",
  // La nuit, la nappe passe au gris très sombre ; le rose de texte
  // s'éclaircit pour rester lisible (8,3:1).
  themeAlternatif: {
    ...theme,
    fond: "#141618",
    carte: "#1d2023",
    texte: "#f3f4f5",
    secondaire: "#b4bac0",
    note: "#ff8cc0",
  },

  hero: {
    image: "",
    titre: "Bien Servi",
    sousTitre:
      "Bistrot et cave à manger : une cuisine de marché qui change chaque " +
      "semaine, des vins vivants et une salle qui se remplit vite.",
  },

  // Peint sur le rideau, sous le nom ; et la phrase qui apparaît quand le
  // rideau est levé.
  rideau: { sousNom: "Bistrot · Cave · Paris 20ᵉ", accueil: "On vous attend." },

  apropos: {
    titre: "La maison",
    texte:
      "Bien Servi, c'est le bistrot du coin de la rue qu'on aurait aimé avoir " +
      "en bas de chez soi. Le midi, une formule qui change tous les jours ; le " +
      "soir, des assiettes à partager et une cave de petits vignerons. En " +
      "cuisine, des légumes de maraîchers d'Île-de-France et des poissons de " +
      "petite pêche ; en salle, un verre qui a du caractère, sans leçon.",
    image: "",
  },
  etiquettes: ["Cuisine de marché", "Vins vivants", "Privatisation possible"],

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
        note: "Tous nos plats sont faits maison. Viandes d'origine France, frites coupées sur place.",
        categories: [
          { nom: "Pour commencer", plats: [
            plat("Poireaux vinaigrette", "9 €", "Noisettes torréfiées, œuf mimosa."),
            plat("Velouté de potimarron", "8 €", "Crème crue, graines de courge grillées."),
            plat("Terrine de campagne", "10 €", "Pickles maison, pain au levain."),
            plat("Œuf parfait", "11 €", "Crème de champignons, croûtons à l'ail."),
            plat("Burrata crémeuse", "12 €", "Tomates confites, basilic, huile d'olive."),
          ] },
          { nom: "Les salades", plats: [
            plat("Salade César", "17 €", "Poulet fermier rôti, romaine, parmesan, croûtons, sauce César maison."),
            plat("Salade de chèvre chaud", "16 €", "Toasts de chèvre, miel, noix, jeunes pousses."),
            plat("Salade de lentilles", "16 €", "Lentilles vertes, saumon fumé, œuf mollet, herbes."),
          ] },
          { nom: "Les viandes", plats: [
            plat("Entrecôte, frites maison", "28 €", "300 g de bœuf maturé, sauce béarnaise."),
            plat("Tartare de bœuf au couteau", "22 €", "Préparé ou à préparer, frites maison, salade."),
            plat("Joue de bœuf au vin rouge", "23 €", "Carottes rôties, purée à l'huile d'olive."),
            plat("Burger du bistrot", "19 €", "Bœuf haché minute, comté affiné, oignons confits, frites."),
            plat("Suprême de volaille fermière", "21 €", "Jus corsé, gratin de pommes de terre."),
            plat("Côte de cochon", "24 €", "Moutarde à l'ancienne, pommes grenaille."),
          ] },
          { nom: "Poissons et légumes", plats: [
            plat("Lieu jaune, beurre blanc", "24 €", "Poireaux fondants, pommes de terre écrasées."),
            plat("Pavé de saumon", "22 €", "Sauce vierge, riz noir, fenouil."),
            plat("Risotto de petit épeautre", "19 €", "Champignons des bois, parmesan affiné."),
          ] },
          { nom: "À partager", plats: [
            plat("Planche de fromages", "16 €", "Trois fromages fermiers, confiture de figue."),
            plat("Planche mixte", "22 €", "Charcuterie et fromages, pain au levain."),
            plat("Jambon blanc à la truffe", "14 €", "Tranché minute, beurre demi-sel."),
          ] },
          { nom: "Desserts", plats: [
            plat("Riz au lait, caramel", "8 €", "Caramel au beurre salé, éclats de sablé."),
            plat("Mousse au chocolat", "8 €", "Chocolat noir 70 %, fleur de sel."),
            plat("Crème brûlée", "8 €", "Vanille de Madagascar."),
            plat("Tarte fine aux pommes", "9 €", "Glace vanille."),
            plat("Café gourmand", "10 €", "Trois mignardises du jour."),
          ] },
        ],
      },
      {
        id: "vins",
        nom: "Les vins",
        note: "Une cave de petits vignerons, en bio ou en nature pour la plupart.",
        categories: [
          { nom: "Au verre (12 cl)", plats: [
            plat("Chenin, Loire", "7 €", "Blanc vif et salin."),
            plat("Gamay, Beaujolais", "7 €", "Rouge fruité, à boire frais."),
            plat("Rosé de Provence", "7 €", "Pâle, sec, notes d'agrumes."),
            plat("Bulles de Savoie", "8 €", "Méthode ancestrale."),
          ] },
          { nom: "À la bouteille", plats: [
            plat("Chenin sec, Anjou", "36 €", "Coing, miel, belle tension."),
            plat("Côtes de Castillon, Bordeaux", "38 €", "Merlot souple, fruits noirs."),
            plat("Syrah, nord du Rhône", "44 €", "Poivre, olive noire."),
            plat("Rosé de Provence", "32 €", "La bouteille de l'été."),
            plat("Champagne brut", "69 €", "Petit récoltant de la Montagne de Reims."),
          ] },
        ],
      },
      {
        id: "softs",
        nom: "Softs",
        categories: [
          { nom: "Sodas et jus", plats: [
            plat("Coca-Cola ou Coca-Cola Zéro", "4,50 €", "33 cl."),
            plat("Orangina", "4,50 €", "25 cl."),
            plat("Limonade artisanale", "4,50 €", "Citron ou framboise, 33 cl."),
            plat("Thé glacé maison", "5 €", "Pêche et verveine, 33 cl."),
            plat("Jus de pomme fermier", "5 €", "Normandie, 25 cl."),
            plat("Jus d'orange pressé", "6 €", "Pressé minute, 25 cl."),
          ] },
        ],
      },
      {
        id: "bieres",
        nom: "Bières",
        note: "À la pression : 20 cl ou 50 cl.",
        categories: [
          { nom: "Blondes", plats: [
            plat("Blonde de Paris", "4 € · 8 €", "20 cl · 50 cl — légère et désaltérante, brassée à Paris."),
            plat("Pils", "4 € · 7,50 €", "20 cl · 50 cl — houblonnée et sèche."),
          ] },
          { nom: "Blanche", plats: [
            plat("Blanche belge", "4,50 € · 8,50 €", "20 cl · 50 cl — agrumes et coriandre."),
          ] },
          { nom: "Brunes", plats: [
            plat("Brune d'abbaye", "5 € · 9,50 €", "20 cl · 50 cl — caramel, fruits secs."),
            plat("Stout", "5 € · 9,50 €", "20 cl · 50 cl — café torréfié, chocolat noir."),
          ] },
        ],
      },
      {
        id: "cocktails",
        nom: "Cocktails",
        note: "Préparés au bar, avec des sirops maison.",
        categories: [
          { nom: "Avec alcool", plats: [
            plat("Le Bien Servi", "12 €", "Gin, pamplemousse rose, romarin, tonic."),
            plat("Spritz", "10 €", "Apéritif à l'orange amère, prosecco, eau gazeuse."),
            plat("Mojito", "11 €", "Rhum blanc, citron vert, menthe fraîche, sucre de canne."),
            plat("Negroni", "12 €", "Gin, vermouth rouge, bitter."),
            plat("Espresso martini", "12 €", "Vodka, café serré, liqueur de café."),
            plat("Margarita", "11 €", "Tequila, triple sec, citron vert, bord salé."),
          ] },
          { nom: "Sans alcool", plats: [
            plat("Virgin mojito", "8 €", "Citron vert, menthe, sucre de canne, eau gazeuse."),
            plat("Rose des Pyrénées", "8 €", "Framboise, citron vert, tonic."),
            plat("Ginger mule sans alcool", "8 €", "Gingembre frais, citron vert, ginger beer."),
            plat("Spritz sans alcool", "9 €", "Apéritif amer sans alcool, pétillant, orange."),
          ] },
        ],
      },
      {
        id: "alcools",
        nom: "Alcools",
        note: "Servis en 4 cl.",
        categories: [
          { nom: "Whiskies", plats: [
            plat("Single malt écossais, 12 ans", "11 €", "Tourbé et fumé."),
            plat("Bourbon", "9 €", "Vanille, caramel."),
            plat("Whisky japonais", "13 €", "Fin et floral."),
          ] },
          { nom: "Rhums et eaux-de-vie", plats: [
            plat("Rhum ambré", "9 €", "Antilles, 8 ans."),
            plat("Cognac VS", "10 €", "Fruité, boisé léger."),
            plat("Calvados", "9 €", "Pays d'Auge."),
            plat("Armagnac", "10 €", "Bas-Armagnac, 10 ans."),
          ] },
          { nom: "Digestifs", plats: [
            plat("Chartreuse verte", "9 €", "Plantes des Alpes."),
            plat("Limoncello maison", "7 €", "Citrons de Menton."),
          ] },
        ],
      },
    ],
  },

  avis: { titre: "Ils en parlent", items: [] },

  infos: {
    adresse: "Rue des Pyrénées, 75020 Paris",
    telephone: "01 43 00 00 00",
    email: "",
    horaires: [
      { jour: "Lundi", heures: "Fermé" },
      { jour: "Mardi – Vendredi", heures: "12 h – 14 h 30 · 19 h 30 – 23 h" },
      { jour: "Samedi", heures: "19 h 30 – minuit" },
      { jour: "Dimanche", heures: "Fermé" },
    ],
    googleMapsEmbed:
      "https://maps.google.com/maps?q=Rue%20des%20Pyr%C3%A9n%C3%A9es%2075020%20Paris&output=embed",
  },
  reservationUrl: "",

  reseaux: { instagram: "", facebook: "" },

  // Pilotés par le back-office (blocs) ; vides par défaut dans la démo.
  annonce: null,
  boutons: [],

  sections: { apropos: true, galerie: true, menu: true, avis: true },
};

export default config;
