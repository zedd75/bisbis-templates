// Lit les blocs pilotés depuis le back-office (annonce, boutons d'action)
// dans `restaurants.contenus`.
//
// Requête SÉPARÉE et silencieuse, volontairement : une base qui ne connaît
// pas encore cette colonne répond par une erreur. Glissée dans la lecture de
// la galerie, cette erreur ferait perdre au site ses photos ; ici, elle ne
// fait perdre que les blocs (null : le site garde sa config).
//
// Trois etats : undefined tant que la lecture est en route, puis l'objet lu,
// ou null (absent, erreur). Une page qui depend des blocs (Privatiser) attend
// pendant le premier, au lieu de renvoyer le visiteur a l'accueil.
import { useEffect, useState } from "react";
import { SUPABASE_URL, SUPABASE_KEY } from "../lib/supabase.js";

export default function useContenusSupabase(restaurantId) {
  const [contenus, setContenus] = useState(undefined);

  useEffect(() => {
    if (!restaurantId) {
      setContenus(null);
      return;
    }
    let annule = false;
    const rid = encodeURIComponent(restaurantId);
    fetch(`${SUPABASE_URL}/rest/v1/restaurants?id=eq.${rid}&select=contenus`, {
      headers: { apikey: SUPABASE_KEY },
      cache: "no-store",
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((lignes) => {
        if (!annule) setContenus(lignes?.[0]?.contenus || null);
      })
      .catch(() => {
        if (!annule) setContenus(null);
      });
    return () => {
      annule = true;
    };
  }, [restaurantId]);

  return contenus;
}
