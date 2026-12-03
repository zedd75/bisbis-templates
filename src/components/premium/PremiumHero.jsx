// Hero plein écran : label doré, grand titre serif, filet + losange,
// sous-titre en italique, deux boutons. L'entrée est animée en CSS
// (classe phero__content--enter).
import LienInterne from "../shared/LienInterne.jsx";
import { lienReservation } from "../../utils/reservation.js";
import { capaciteActive } from "../../utils/capacites.js";
import useImageChargee from "../../hooks/useImageChargee.js";
import { fondCss } from "../../utils/chargementImage.js";

export default function PremiumHero({ config, t }) {
  const reservationUrl = lienReservation(config);
  // Photo affichée seulement une fois chargée, en fondu (utils/chargementImage.js).
  const photo = useImageChargee(config.images.hero);
  return (
    <section id="top" className="phero">
      <div
        className="phero__fond"
        data-charge={photo ? "oui" : "non"}
        style={{ backgroundImage: fondCss(photo) }}
        aria-hidden="true"
      />
      <div className="phero__overlay" />
      <div className="phero__content phero__content--enter">
        <p className="phero__label">{t.hero.label}</p>
        <h1 className="phero__title">{t.hero.titre}</h1>

        <div className="pdivider">
          <span className="pdivider__line" />
          <span className="pdivider__diamond" />
          <span className="pdivider__line" />
        </div>

        <p className="phero__subtitle">{t.hero.sousTitre}</p>

        <div className="phero__actions">
          {reservationUrl && <a
            href={reservationUrl}
            target="_blank"
            rel="noreferrer"
            className="pbtn pbtn--gold"
          >
            {t.hero.cta1}
          </a>}
          {capaciteActive(config, "menu") && <LienInterne to="/carte" className="pbtn pbtn--outline">
            {t.hero.cta2}
          </LienInterne>}
        </div>
      </div>
    </section>
  );
}
