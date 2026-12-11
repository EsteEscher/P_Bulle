// @ts-check

import { averageFragments, sumFragments } from "../fragments-energie/fragments";

// TODO : importer sumFragments et averageFragments depuis ../fragments-energie/fragments.js

/**
 * Crée une formule à partir d'un nom et d'un nombre variable d'ingrédients.
 */
/**
 *
 * @param {*} name
 * @param  {...any} ingredients
 * @returns
 */
export function createFormula(name, ...ingredients) {
  // TODO
  return {
    name,
    ingredients,
    energy: sumFragments(...ingredients),
  };
}

/**
 * Répartit une énergie en parts égales.
 */
/**
 *
 * @param {*} energy
 * @param {*} parts
 * @returns
 */
export function splitEnergy(energy, parts) {
  // TODO
  return {
    share: (energy - (energy % parts)) / parts,
    remainder: energy % parts,
  };
}

/**
 * Analyse les ingrédients d'une formule.
 */
export function analyzeFormula(formula) {
  // TODO
  let min = 0;
  let max = 0;
  const object = {
    name: formula.name,
    count:
    min:
    max:
    average:
  };
  return object;
}

/**
 * Compare l'énergie de deux formules.
 */
export function compareFormulas(first, second) {
  // TODO
}

/**
 * Fusionne deux formules en une nouvelle formule, sans modifier les originales.
 */
export function fuseFormulas(name, first, second) {
  // TODO
}
