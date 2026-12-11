// @ts-check

import { calculateEnergy, multiplyEnergy } from "./energie";

// TODO : importer calculateEnergy et multiplyEnergy depuis energie.js
// TODO : importer formatResult depuis messages.js

/**
 * Crée une synthèse à partir d'une énergie de base et d'un bonus.
 */
/**
 *
 * @param {*} name
 * @param {*} base
 * @param {*} bonus
 * @returns {string}
 */
export function createSynthesis(name, base, bonus = 0) {
  // TODO
  let hey = calculateEnergy(base, bonus);
  return `${name} : ${hey}`;
}

/**
 * Crée une synthèse avec une énergie multipliée.
 */
/**
 *
 * @param {*} name
 * @param {*} base
 * @param {*} factor
 * @returns {string}
 */
export function createBoostedSynthesis(name, base, factor = 2) {
  // TODO
  let hey = multiplyEnergy(base, factor);
  return `${name} : ${hey}`;
}
