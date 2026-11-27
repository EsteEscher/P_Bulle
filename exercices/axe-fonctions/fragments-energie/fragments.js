// @ts-check

import { forgeMessage } from "../catalyseur/catalyseur";

/**
 * Additionne un nombre variable de fragments d'énergie.
 */
/**
 *
 * @param  {...any} fragments
 * @returns {Number}
 */
export function sumFragments(...fragments) {
  // TODO
  let check = 0;
  for (let fragment of fragments) {
    check += fragment;
  }
  return check;
}

/**
 * Compte le nombre de fragments reçus.
 */
/**
 *
 * @param  {...any} fragments
 * @returns {number}
 */
export function countFragments(...fragments) {
  // TODO
  return fragments.length;
}

/**
 * Calcule la moyenne des fragments reçus.
 */
/**
 *
 * @param  {...any} fragments
 * @returns {Number}
 */
export function averageFragments(...fragments) {
  // TODO
  let check = 0;
  for (let fragment of fragments) {
    check += fragment;
  }
  return check / fragments.length;
}

/**
 * Ajoute la somme des fragments à une valeur de base.
 */
/**
 *
 * @param {*} base
 * @param  {...any} fragments
 * @returns {Number}
 */
export function totalWithBase(base, ...fragments) {
  // TODO
  let check = 0;
  for (let fragment of fragments) {
    check += fragment;
  }
  return check + base;
}

/**
 * Construit un libellé indiquant le nombre de valeurs.
 */
/**
 *
 * @param {*} name
 * @param  {...any} values
 * @returns {string}
 */
export function formulaLabel(name, ...values) {
  // TODO
  return `${name} : ${values.length} valeurs`;
}

/**
 * Prépare un résumé contenant la somme des valeurs.
 */
/**
 *
 * @param {*} name
 * @param  {...any} values
 * @returns {string}
 */
export function prepareMixture(name, ...values) {
  // TODO
  let check = 0;
  for (let fragment of values) {
    check += fragment;
  }
  return `${name} = ${check}`;
}
