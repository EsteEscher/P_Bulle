// @ts-check

export const UNIVERSITIES = [
  "Académie Babbage",
  "Institut Lovelace",
  "Université Hopper",
  "École Dijkstra",
  "Collège Von Neumann",
];

export const MASTER_REQUIRED = ["Institut Lovelace", "École Dijkstra"];

/**
 * Indique si une université est connue.
 */
/**
 *
 * @param {*} university
 * @returns {Boolean}
 */
export function isKnownUniversity(university) {
  // TODO
  let isIn;
  for (let i = 0; i < UNIVERSITIES.length; i++) {
    isIn = UNIVERSITIES[i] === university;
    if (isIn === true) return true;
  }
  return false;
}

/**
 * Convertit un titre en niveau numérique.
 */
/**
 *
 * @param {*} title
 * @returns
 */
export function titleLevel(title) {
  // TODO
  let level;
  switch (title) {
    case "Bachelor": {
      level = 1;
      break;
    }
    case "Master": {
      level = 2;
      break;
    }
    default: {
      level = 0;
      break;
    }
  }
  return level;
}

/**
 * Indique si une université exige un Master.
 */
/**
 *
 * @param {*} university
 * @returns
 */
export function requiresMaster(university) {
  // TODO
  let isIn;
  for (let i = 0; i < MASTER_REQUIRED.length; i++) {
    isIn = MASTER_REQUIRED[i] === university;
    if (isIn === true) return true;
  }
  return false;
}

/**
 * Indique si un visiteur est considéré comme fiable.
 */
/**
 *
 * @param {*} university
 * @param {*} title
 * @returns {Boolean}
 */
export function isTrusted(university, title) {
  // TODO
  let isIn;
  return (
    (isKnownUniversity(university) &&
      !requiresMaster(university) &&
      titleLevel(title) >= 1) ||
    (requiresMaster(university) && titleLevel(title) === 2)
  );
}

/**
 * Construit le message d'accueil selon l'université et le titre.
 */
/**
 *
 * @param {*} university
 * @param {*} title
 * @returns
 */
export function welcomeMessage(university, title) {
  // TODO
  if (!isKnownUniversity(university)) return "Université inconnue";
  if (titleLevel(title) < 1) return "Titre inconnu";
  if (requiresMaster(university) && titleLevel(title) < 2)
    return "Master requis";
  return "Bienvenue dans la Citadelle";
}

/**
 * Vérifie que tous les visiteurs sont fiables.
 */
/**
 *
 * @param {*} universities
 * @param {*} titles
 * @returns
 */
export function allTrusted(universities, titles) {
  // TODO
  let trust = true;
  for (let i = 0; i < universities.length; i++) {
    if (!isTrusted(universities[i], titles[i])) trust = false;
  }
  return trust;
}
