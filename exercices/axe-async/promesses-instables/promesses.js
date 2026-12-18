// @ts-check

/**
 * Crée une promesse immédiatement résolue avec un message.
 */
/**
 *
 * @param {*} message
 * @returns
 */
export function createSignal(message) {
  // TODO
  return new Promise((resolve) => {
    resolve(message);
  });
}

/**
 * Retourne une valeur après un délai.
 */
/**
 *
 * @param {*} value
 * @param {*} delay
 * @returns
 */
export function delayValue(value, delay) {
  // TODO
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), delay);
  });
}

/**
 * Vérifie un code temporel.
 */
/**
 *
 * @param {*} code
 * @returns
 */
export function checkTemporalCode(code) {
  // TODO
  return new Promise((resolve, reject) => {
    if (code === "NYX") resolve("Code accepté");
    else reject(new Error("Code refusé"));
  });
}

/**
 * Prépare un message à partir d'un signal asynchrone.
 */
/**
 *
 * @param {*} message
 * @returns
 */
export function prepareMessage(message) {
  // TODO
  return createSignal(message).then(() => `Signal : ${message}`);
}

/**
 * Vérifie un code et transforme un rejet en message de refus.
 */
/**
 *
 * @param {*} code
 * @returns
 */
export function safeTemporalCode(code) {
  // TODO
  return checkTemporalCode(code).catch(() => "Code refusé");
}
