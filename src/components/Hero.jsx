// Grande image d'accueil plein écran avec le nom, le slogan et 2 boutons.
// La photo n'apparaît qu'une fois chargée, en fondu, sur la couleur de fond
// (voir utils/chargementImage.js) : jamais d'image de remplacement visible.
import useImageChargee from "../hooks/useImageChargee.js";
import { fondCss } from "../utils/chargementImage.js";

export default function Hero({ config }) {
  const tel = config.infos.telephone.replace(/\s/g, "");
  const photo = useImageChargee(config.hero.image);

  return (
    <section id="hero" className="hero">
      <div
        className="hero__fond"
        data-charge={photo ? "oui" : "non"}
        style={{ backgroundImage: fondCss(photo), backgroundPosition: config.hero.cadrage || undefined }}
        aria-hidden="true"
      />
      <div className="hero__overlay" />
      <div className="hero__content">
        <h1 className="hero__title">{config.hero.titre}</h1>
        <p className="hero__subtitle">{config.hero.sousTitre}</p>
        <div className="hero__actions">
          <a href="#menu" className="btn btn--primary">
            Voir la carte
          </a>
          <a href={`tel:${tel}`} className="btn btn--outline">
            Réserver une table
          </a>
        </div>
      </div>
    </section>
  );
}
