// STATUT DU SITE — en ligne, ou mis hors ligne depuis le back-office.
//
// Pourquoi : un restaurateur qui ne paie plus son abonnement peut voir son
// site mis hors ligne (ses conditions de vente le prévoient). Le site demande
// donc à la base un simple oui/non ; rien d'autre de la fiche du client
// n'est lisible.
//
// Règle de prudence : au moindre doute (base injoignable, fonction absente,
// réponse inattendue), le site RESTE EN LIGNE. Couper un site payé par erreur
// serait bien plus grave que de laisser un site impayé en ligne une minute.
//
// Logique pure : fetch est injecté, pour tester sans navigateur.

// Seul un `true` explicite met le site hors ligne.
export function estHorsLigne(reponse) {
  return reponse === true;
}

// Interroge la base. Ne lève jamais d'erreur : renvoie false en cas de souci.
export async function lireSiteHorsLigne(restaurantId, { url, cle, faireFetch = globalThis.fetch } = {}) {
  if (!restaurantId || !url || !cle || typeof faireFetch !== "function") return false;
  try {
    const r = await faireFetch(`${url}/rest/v1/rpc/site_hors_ligne`, {
      method: "POST",
      headers: { apikey: cle, "Content-Type": "application/json" },
      body: JSON.stringify({ rid: restaurantId }),
      cache: "no-store",
    });
    if (!r.ok) return false;
    return estHorsLigne(await r.json());
  } catch {
    return false;
  }
}
