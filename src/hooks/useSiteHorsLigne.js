// Le site a-t-il été mis hors ligne depuis le back-office ? false tant que la
// réponse n'est pas arrivée, et en cas de doute (voir utils/statutSite.js).
import { useEffect, useState } from "react";
import { SUPABASE_URL, SUPABASE_KEY } from "../lib/supabase.js";
import { lireSiteHorsLigne } from "../utils/statutSite.js";

export default function useSiteHorsLigne(restaurantId) {
  const [horsLigne, setHorsLigne] = useState(false);

  useEffect(() => {
    let annule = false;
    lireSiteHorsLigne(restaurantId, { url: SUPABASE_URL, cle: SUPABASE_KEY }).then((v) => {
      if (!annule) setHorsLigne(v);
    });
    return () => {
      annule = true;
    };
  }, [restaurantId]);

  return horsLigne;
}
