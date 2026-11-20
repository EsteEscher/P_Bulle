// @ts-check

/**
 * Additionne les numéros de ronde de 1 au nombre indiqué.
 */
/**
 *
 * @param {Number} numberOfRounds
 * @returns {Number}
 */
export function sumRounds(numberOfRounds) {
  // TODO
  let y = 0;
  for (let x = 0; x <= numberOfRounds; x++) {
    y += x;
  }
  return y;
}

/**
 * Compte le nombre de caractères d'un code.
 */
/**
 *
 * @param {*} code
 * @returns
 */
export function countSymbols(code) {
  // TODO
  let y = 0;
  for (let x of code) y++;
  return y;
}

/**
 * Compte le nombre de caractères `X` dans un code.
 */
/**
 *
 * @param {*} code
 * @returns
 */
export function countX(code) {
  // TODO
  let y = 0;
  for (let x of code) {
    if (x == "X") y++;
  }
  return y;
}

/**
 * Calcule le nombre de tours complets possibles avant épuisement de l'énergie.
 */
/**
 *
 * @param {*} energy
 * @param {*} consumption
 * @returns {Number}
 */
export function turnsBeforeEmpty(energy, consumption) {
  // TODO
  let y = 0;
  while (energy >= 30) {
    energy -= consumption;
    y++;
  }
  return y;
}

/**
 * Retourne la première ronde pour laquelle le total dépasse une limite.
 */
/**
 *
 * @param {*} limit
 * @returns {Number}
 */
export function firstRoundAbove(limit) {
  // TODO
  let y = 0;
  let x = 0;
  while (y <= limit) {
    if (y == 0) y++;
    else y += y;

    x++;
  }
  return x;
}
