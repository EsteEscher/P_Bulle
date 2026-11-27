// @ts-check

/**
 * Double une charge.
 */
/**
 *
 * @param {*} charge
 * @returns {Number}
 */
export function doubleCharge(charge) {
  // TODO
  return charge * 2;
}

/**
 * Calcule une puissance à partir d'une base et d'un multiplicateur.
 */
/**
 *
 * @param {*} base
 * @param {*} multiplier
 * @returns {number}
 */
export function forgePower(base, multiplier) {
  // TODO
  return base * multiplier;
}

/**
 * Stabilise une énergie avec un facteur, égal à 2 par défaut.
 */
/**
 *
 * @param {*} energy
 * @param {*} factor
 * @returns {Number}
 */
export function stabilizeEnergy(energy, factor = 2) {
  // TODO
  return energy * factor;
}

/**
 * Construit un message de la Forge.
 */
/**
 *
 * @param {*} element
 * @param {*} prefix
 * @returns {string}
 */
export function forgeMessage(element, prefix = "Forge") {
  // TODO
  return `${prefix} : ${element}`;
}

/**
 * Calcule l'énergie restante après une perte.
 */
/**
 *
 * @param {*} energy
 * @param {*} loss
 * @returns {number}
 */
export function calculateOutput(energy, loss) {
  // TODO
  return energy - loss;
}

/**
 * Calcule puis amplifie l'énergie restante.
 */
/**
 *
 * @param {*} energy
 * @param {*} loss
 * @param {*} factor
 * @returns {Number}
 */
export function boostedOutput(energy, loss, factor = 2) {
  // TODO
  return (energy - loss) * factor;
}
