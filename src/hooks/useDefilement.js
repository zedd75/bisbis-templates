// Deux petits outils de mouvement liés au défilement, sans dépendance.
//
// Rien ne bouge pour qui demande moins d'animations à son appareil : les
// éléments sont alors « vus » tout de suite et la progression reste au
// milieu (0,5), soit la position de repos prévue par les feuilles de style.
import { useEffect, useRef, useState } from "react";

export const moinsDAnimations = () =>
  typeof window !== "undefined" && Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);

// Marque un élément « vu » la première fois qu'une part `seuil` de sa
// hauteur est entrée par le bas de l'écran. Un élément déjà dépassé (saut
// d'ancre, touche Fin, page rouverte plus bas) compte aussi comme vu : un
// simple observateur d'intersection le raterait, et il resterait caché.
export function useVu(seuil = 0.2) {
  const ref = useRef(null);
  const [vu, setVu] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || moinsDAnimations()) { setVu(true); return undefined; }
    let image = 0;
    const verifier = () => {
      image = 0;
      const r = el.getBoundingClientRect();
      if (r.top + r.height * seuil < (window.innerHeight || 0)) {
        setVu(true);
        arreter();
      }
    };
    const demander = () => { if (!image) image = requestAnimationFrame(verifier); };
    function arreter() {
      window.removeEventListener("scroll", demander);
      window.removeEventListener("resize", demander);
      cancelAnimationFrame(image);
    }
    window.addEventListener("scroll", demander, { passive: true });
    window.addEventListener("resize", demander);
    verifier();
    return arreter;
  }, [seuil]);
  return [ref, vu];
}

// Avancée d'un élément dans l'écran, de 0 (il entre par le bas) à 1 (il sort
// par le haut), posée dans la variable CSS `nom`. Une seule écoute du
// défilement par élément, limitée à une image par rafraîchissement.
export function useProgression(nom = "--p") {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || moinsDAnimations()) return undefined;
    let image = 0;
    const calculer = () => {
      image = 0;
      const r = el.getBoundingClientRect();
      const h = window.innerHeight || 1;
      const p = Math.min(1, Math.max(0, (h - r.top) / (h + r.height)));
      el.style.setProperty(nom, p.toFixed(3));
    };
    const demander = () => { if (!image) image = requestAnimationFrame(calculer); };
    calculer();
    window.addEventListener("scroll", demander, { passive: true });
    window.addEventListener("resize", demander);
    return () => {
      window.removeEventListener("scroll", demander);
      window.removeEventListener("resize", demander);
      cancelAnimationFrame(image);
    };
  }, [nom]);
  return ref;
}
