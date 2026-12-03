// Renvoie l'adresse d'une photo seulement quand elle est entièrement chargée
// (null avant). Quand l'adresse change, l'ancienne photo reste affichée
// jusqu'à ce que la nouvelle soit prête : jamais de trou ni d'éclair.
// Une photo qui ne se charge pas n'est jamais affichée (pas d'icône cassée).
import { useEffect, useState } from "react";
import { prechargerImage, urlAffichable } from "../utils/chargementImage.js";

export default function useImageChargee(url) {
  const [prete, setPrete] = useState(null);
  const cible = urlAffichable(url);

  useEffect(() => {
    if (!cible) return undefined;
    let annule = false;
    prechargerImage(cible)
      .then((u) => {
        if (!annule) setPrete(u);
      })
      .catch(() => {});
    return () => {
      annule = true;
    };
  }, [cible]);

  return cible ? prete : null;
}
