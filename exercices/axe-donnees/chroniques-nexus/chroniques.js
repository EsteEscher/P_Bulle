// @ts-check

/**
 * Représente une découverte conservée dans les Archives.
 */
export class Discovery {
  /**
   * Crée une nouvelle découverte.
   */
  /**
   *
   * @param {*} name
   * @param {*} date
   * @param {*} importance
   */
  constructor(name, date, importance) {
    // TODO
    this.name = name;
    this.date = date;
    this.importance = importance;
  }

  /**
   * Indique si la découverte est importante.
   */
  isImportant() {
    // TODO
    return this.importance >= 4;
  }

  /**
   * Retourne l'année de la découverte.
   */
  year() {
    // TODO
    return this.date.getFullYear();
  }
}

/**
 * Calcule le nombre de jours entre deux dates.
 */
/**
 *
 * @param {*} date1
 * @param {*} date2
 * @returns
 */
export function daysBetween(date1, date2) {
  // TODO
  const MS_PER_DAY = 1000 * 60 * 60 * 24;
  return (date2 - date1) / MS_PER_DAY;
}

/**
 * Recherche une découverte par son nom.
 */
/**
 *
 * @param {*} discoveries
 * @param {*} name
 * @returns
 */
export function findDiscovery(discoveries, name) {
  // TODO
  return discoveries.find((discoveries) => discoveries.name === name);
}

/**
 * Construit un résumé d'une découverte.
 */
/**
 *
 * @param {*} discovery
 * @returns
 */
export function discoverySummary(discovery) {
  // TODO
  return `${discovery.name} - ${discovery.year()}`;
}
