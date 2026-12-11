// @ts-check

export const MAX_DRONES_PER_CORRIDOR = 5;

/**
 * Valide une altitude autorisée.
 */
/**
 *
 * @param {*} altitude
 * @returns
 */
export function validateAltitude(altitude) {
  // TODO
  switch (altitude) {
    case 50:
    case 100:
    case 150: {
      return altitude;
    }
    default: {
      throw new Error(`Altitude interdite : ${altitude} m`);
      break;
    }
  }
}

/**
 * Compte les drones présents à une altitude.
 */
/**
 *
 * @param {*} altitudes
 * @param {*} altitude
 * @returns
 */
export function countAtAltitude(altitudes, altitude) {
  // TODO
  let i = 0;
  for (let x of altitudes) {
    if (x === altitude) i++;
  }
  return i;
}

/**
 * Vérifie qu'un couloir ne dépasse pas sa capacité.
 */
/**
 *
 * @param {*} altitudes
 * @param {*} altitude
 * @returns
 */
export function checkCorridor(altitudes, altitude) {
  // TODO
  let i = 0;
  for (let x of altitudes) {
    if (x === altitude) i++;
  }
  if (i > 5) throw new Error(`Collision à ${altitude} m`);
  return i;
}

/**
 * Vérifie les altitudes et la capacité de tous les couloirs.
 */
export function checkAirspace(altitudes) {
  // TODO
  for (let x of altitudes) {
    switch (x) {
      case 50:
      case 100:
      case 150: {
        return "Espace aérien sûr";
      }
      default: {
        throw new Error(`Altitude interdite : ${x} m`);
      }
    }
  }
}

/**
 * Produit un rapport sans propager les erreurs de validation.
 */
export function airspaceReport(altitudes) {
  // TODO
}
