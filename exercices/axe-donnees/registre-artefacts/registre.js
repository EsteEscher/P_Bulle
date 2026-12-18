// @ts-check

// TODO : importer createArtifact et artifactLabel depuis ../fiches-artefacts/artefacts.js
// TODO : importer isArchiveCode et normalizeArtifactName depuis ../inventaire-archives/inventaire.js
import {
  isArchiveCode,
  normalizeArtifactName,
} from "../inventaire-archives/inventaire.js";
import {
  createArtifact,
  artifactLabel,
} from "../fiches-artefacts/artefacts.js";

/**
 * Transforme une ligne du registre en fiche d'artefact.
 */
/**
 *
 * @param {*} line
 * @returns
 */
export function parseEntry(line) {
  // TODO
  const [code, name, powerText] = line.split(";").map((part) => part.trim());
  if (!isArchiveCode(code)) {
    throw new Error(`Code invalide : ${code}`);
  }
  const power = Number(powerText);
  if (powerText === "" || Number.isNaN(power)) {
    throw new Error(`Puissance invalide : ${name}`);
  }
  const id = Number(code.slice(4));
  return createArtifact(id, name, power);
}

/**
 * Construit le registre à partir d'un texte de plusieurs lignes.
 */
/**
 *
 * @param {*} text
 * @returns
 */
export function buildRegistry(text) {
  // TODO
  if (!text.trim()) return [];
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map(parseEntry);
}

/**
 * Sélectionne et trie les artefacts les plus puissants, sans modifier le registre.
 */
export function strongestArtifacts(registry, minPower = 0) {
  // TODO
  return registry
    .filter((artifact) => artifact.power >= minPower)
    .sort((a, b) => b.power - a.power || a.name.localeCompare(b.name));
}

/**
 * Construit les libellés de tous les artefacts.
 */
export function registryLabels(registry) {
  // TODO
  return registry.map(artifactLabel);
}

/**
 * Calcule la puissance totale du registre.
 */
export function totalPower(registry) {
  // TODO
  return registry.reduce((sum, artifact) => sum + artifact.power, 0);
}

/**
 * Regroupe les noms des artefacts par niveau de puissance.
 */
export function groupByPowerLevel(registry) {
  // TODO
  return registry.reduce(
    (groups, artifact) => {
      if (artifact.power < 50) groups.faible.push(artifact.name);
      else if (artifact.power < 80) groups.moyen.push(artifact.name);
      else groups.fort.push(artifact.name);
      return groups;
    },
    { faible: [], moyen: [], fort: [] },
  );
}

/**
 * Recherche un artefact par son nom, sans tenir compte des majuscules ni des espaces externes.
 */
export function findByName(registry, name) {
  // TODO
  const target = normalizeArtifactName(name);
  return registry.find(
    (artifact) => normalizeArtifactName(artifact.name) === target,
  );
}
