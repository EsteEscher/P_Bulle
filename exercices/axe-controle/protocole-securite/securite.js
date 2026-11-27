// @ts-check

/**
 * Valide une quantité d'énergie.
 */
/**
 *
 * @param {*} energy
 * @returns {Number}
 */
export function validateEnergy(energy) {
  // TODO
  if (energy < 0) throw new Error("Énergie invalide");
  else return energy;
}
/**
 * Vérifie une énergie sans propager l'exception.
 */
/**
 *
 * @param {*} energy
 * @returns
 */
export function safeEnergyCheck(energy) {
  // TODO
  let das;
  try {
    validateEnergy(energy);
    das = "Énergie valide";
  } catch {
    das = "Énergie invalide";
  }
  return das;
}

/**
 * Valide un code de porte autorisé.
 */
/**
 *
 * @param {*} code
 * @returns
 */
export function validateGateCode(code) {
  // TODO
  switch (code) {
    case "ALPHA": {
      return "ALPHA";
    }
    case "BETA": {
      return "BETA";
    }
    case "OMEGA": {
      return "OMEGA";
    }
    default: {
      throw new Error("Code inconnu");
    }
  }
}

/**
 * Vérifie un code de porte sans propager l'exception.
 */
/**
 *
 * @param {*} code
 * @returns
 */
export function safeGateCheck(code) {
  // TODO
  try {
    validateGateCode(code);
    return "Code accepté";
  } catch {
    return "Code refusé";
  }
}

/**
 * Compte les tentatives valides représentées par `A` ou `B`.
 */
/**
 *
 * @param {*} text
 * @returns
 */
export function countValidAttempts(text) {
  // TODO
  let a = 0;
  for (let x of text) {
    if (x === "A" || x === "B") a++;
    x++;
  }
  return a;
}

/**
 * Compte les tentatives effectuées jusqu'au troisième `X` ou à la fin.
 */
/**
 *
 * @param {*} sequence
 * @returns
 */
export function attemptsBeforeLock(sequence) {
  // TODO
  let Die = 0;
  let i = 0;
  for (let x of sequence) {
    if (x === "X") Die++;
    i++;
    if (Die === 3) return i;
  }
  return i;
}
