// @ts-check

/**
 * Ajoute un artefact à l'inventaire.
 */
/**
 *
 * @param {*} inventory
 * @param {*} artifact
 * @returns
 */
export function addArtifact(inventory, artifact) {
  // TODO

  inventory.push(artifact);
  return inventory;
}

/**
 * Retire le dernier artefact de l'inventaire.
 */
/**
 *
 * @param {*} inventory
 * @returns
 */
export function removeLastArtifact(inventory) {
  // TODO
  return inventory.pop();
}

/**
 * Remplace un artefact à une position donnée.
 */
/**
 *
 * @param {*} inventory
 * @param {*} index
 * @param {*} artifact
 * @returns
 */
export function replaceArtifact(inventory, index, artifact) {
  // TODO
  inventory.splice(index, 1, artifact);
  return inventory;
}

/**
 * Recherche un artefact par son nom.
 */
/**
 *
 * @param {*} inventory
 * @param {*} name
 * @returns
 */
export function findArtifact(inventory, name) {
  // TODO
  return inventory.find((item) => item === name);
}

/**
 * Normalise le nom d'un artefact.
 */
/**
 *
 * @param {*} name
 * @returns
 */
export function normalizeArtifactName(name) {
  // TODO
  return name.trim().toLowerCase();
}

/**
 * Indique si un code commence par le préfixe des Archives.
 */
/**
 *
 * @param {*} code
 * @returns
 */
export function isArchiveCode(code) {
  // TODO
  return code.startsWith("ARC-");
}
