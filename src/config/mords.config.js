// ============================================================
//  FICHIER DE CONFIGURATION — démo du design « MORDS » (offre Essentiel)
// ------------------------------------------------------------
//  Restaurant FICTIF : smash burgers, Paris 11ᵉ. Les photos sont des images
//  de démonstration générées, libres d'usage. Pour un vrai client, on part
//  de ce design avec SES photos et SES textes, jamais avec ceux-ci.
//
//  Même forme de données que le modèle Essentiel : le back-office pilote la
//  carte, les infos, les images (logo, accueil, à propos, bandeau), les
//  textes, l'annonce et les boutons d'action.
// ============================================================
import accueil from "../assets/mords/accueil.webp";
import aPropos from "../assets/mords/a-propos.webp";
import bandeau from "../assets/mords/bandeau.webp";

const plat = (nom, prix, desc) => ({ nom, prix, desc });

const config = {
  template: "essentiel",
  design: "mords",

  nom: "MORDS",
  logo: null,
  restaurantId: "mords",

  // Une couleur vive unique, posée en aplats sur un noir de plaque de
  // cuisson. Contrastes mesurés : moutarde sur noir 12,1:1 ; crème sur noir
  // 16,8:1 ; gris sur noir 9,6:1.
  theme: {
    primaire: "#ffc21a",
    surPrimaire: "#0d0c0a",
    secondaire: "#bdb5a6",
    fond: "#0d0c0a",
    texte: "#f3ede1",
    policeTitres: "'Big Shoulders Display', Impact, 'Arial Narrow', sans-serif",
    policeTexte: "'Archivo', system-ui, sans-serif",
  },
  themeDefaut: "sombre",

  hero: {
    image: accueil,
    titre: "Mords",
    sousTitre: "Smash burgers écrasés minute, frites maison. Paris 11ᵉ.",
  },

  apropos: {
    titre: "Écrasé minute",
    texte:
      "Une boule de bœuf haché du matin, écrasée sur la plaque brûlante " +
      "jusqu'à ce que les bords dentellent. Du cheddar affiné, des pickles " +
      "qu'on fait nous-mêmes, un pain brioché toasté au beurre. Rien de plus. " +
      "On ouvre à midi, on ferme quand il n'y a plus de viande.",
    image: aPropos,
  },

  // Photo large posée entre deux catégories de la carte.
  bandeau: { image: bandeau },

  menu: {
    titre: "La carte",
    categories: [
      {
        nom: "Les smash",
        plats: [
          plat("Le Mords", "13,50 €", "Double smash, cheddar affiné, oignons confits, pickles maison, sauce Mords."),
          plat("Le Brûlant", "14 €", "Double smash, pepper jack, jalapeños grillés, mayo chipotle."),
          plat("Le Fumé", "14,50 €", "Double smash, bacon fumé au hêtre, cheddar, sauce barbecue maison."),
          plat("Le Simple", "10 €", "Un smash, cheddar, pickles, moutarde. Le classique."),
          plat("Le Potager", "13 €", "Galette pois chiche et betterave, feta, roquette, oignon rouge pickles."),
        ],
      },
      {
        nom: "À côté",
        plats: [
          plat("Frites maison", "4,50 €", "Coupées sur place, deux cuissons, fleur de sel."),
          plat("Frites Mords", "6,50 €", "Sauce cheddar fondu, oignons frits, ciboulette."),
          plat("Onion rings", "5,50 €", "Pâte à la bière blonde, mayo fumée."),
          plat("Tenders", "8 €", "Cinq morceaux de poulet mariné au babeurre, sauce moutarde-miel."),
        ],
      },
      {
        nom: "Le sucré",
        plats: [
          plat("Milkshake", "6 €", "Vanille, chocolat ou caramel beurre salé."),
          plat("Cookie tiède", "3,50 €", "Chocolat noir et fleur de sel, sorti du four."),
          plat("Sundae", "5 €", "Glace vanille, caramel beurre salé, cacahuètes grillées."),
        ],
      },
      {
        nom: "À boire",
        plats: [
          plat("Limonade maison", "4 €", "Citron pressé, gingembre frais."),
          plat("Bière pression", "4,50 €", "Blonde artisanale d'Île-de-France, 25 cl."),
          plat("Sodas", "3 €", "Cola, citron, ginger beer."),
        ],
      },
      {
        nom: "Formule midi",
        plats: [
          plat("Smash + frites + boisson", "16 €", "Du lundi au vendredi, de 12 h à 15 h. Le Simple, Le Mords ou Le Potager."),
        ],
      },
    ],
  },

  infos: {
    adresse: "Rue Oberkampf, 75011 Paris",
    telephone: "01 43 00 00 00",
    email: "",
    horaires: [
      { jour: "Lundi – Jeudi", heures: "12 h – 15 h · 18 h 30 – 23 h" },
      { jour: "Vendredi – Samedi", heures: "12 h – minuit" },
      { jour: "Dimanche", heures: "12 h – 22 h" },
    ],
    googleMapsEmbed:
      "https://maps.google.com/maps?q=Rue%20Oberkampf%2075011%20Paris&output=embed",
  },

  reseaux: { instagram: "", facebook: "" },

  // Pilotés par le back-office (blocs) ; vides par défaut dans la démo.
  annonce: null,
  boutons: [],

  sections: { apropos: true, menu: true },
};

export default config;
