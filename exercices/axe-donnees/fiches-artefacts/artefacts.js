// @ts-check

/**
 * Crée une fiche d'artefact.
 */
/**
 *
 * @param {*} id
 * @param {*} name
 * @param {*} power
 * @returns
 */
export function createArtifact(id, name, power) {
  // TODO
  return { id, name, power };
}

/**
 * Construit le libellé d'un artefact.
 */
/**
 *
 * @param {*} artifact
 * @returns
 */
export function artifactLabel(artifact) {
  // TODO
  return `${artifact.name} (${artifact.power})`;
}

/**
 * Crée une copie d'un artefact avec une puissance augmentée.
 */
/**
 * 
 * @param {*} artifact 
 * @param {*} bonus 
 * @returns 
 */
export function upgradeArtifact(artifact, bonus) {
  // TODO
  return { ...artifact, power: artifact.power + bonus };
}

/**
 * Crée une copie archivée d'un artefact.
 */
/**
 *
 * @param {*} artifact
 * @returns
 */
export function archiveArtifact(artifact) {
  // TODO
  return { ...artifact, archived: true };
}

/**
 * Convertit un artefact en chaîne JSON.
 */
/**
 * 
 * @param {*} artifact 
 * @returns 
 */
export function toJson(artifact) {
  // TODO
  return JSON.stringify(artifact);
}

/**
 * Recrée un artefact à partir d'une chaîne JSON.
 */
/**
 * 
 * @param {*} text 
 * @returns 
 */
export function fromJson(text) {
  // TODO
  return JSON.parse(text);
}
