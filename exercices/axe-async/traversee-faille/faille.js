// @ts-check

/**
 * Charge un fragment fourni par une fonction asynchrone.
 */
export async function loadFragment(loader) {
  // TODO
  const async = await loader();
  return async;
}

/**
 * Charge un fragment et construit son message de statut.
 */
export async function fragmentStatus(loader) {
  // TODO
  const async = await loader();
  return `Fragment reçu : ${async}`;
}

/**
 * Charge un fragment et gère une éventuelle erreur.
 */
export async function safeLoad(loader) {
  // TODO
  try {
    const async = await loader();
    return async;
  } catch {
    return "Fragment indisponible";
  }
}

/**
 * Charge deux fragments successivement.
 */
export async function loadSequence(firstLoader, secondLoader) {
  // TODO
  const async1 = await firstLoader();
  const async2 = await secondLoader();
  return [async1, async2];
}

/**
 * Vérifie l'état d'un portail distant et gère les erreurs.
 */
export async function openPortal(loader) {
  // TODO
  try {
    const async = await loader();
    return async ? "Portail ouvert" : "Portail fermé";
  } catch {
    return "Erreur temporelle";
  }
}
