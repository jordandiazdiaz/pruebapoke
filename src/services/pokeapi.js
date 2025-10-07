// Servicio para interactuar con la PokeAPI
const BASE_URL = 'https://pokeapi.co/api/v2';

/**
 * Obtiene el listado paginado de especies de Pokémon
 * @param {number} limit - Cantidad de resultados por página
 * @param {number} offset - Índice de inicio
 * @returns {Promise} Promesa con los datos de especies
 */
export const getPokemonSpecies = async (limit = 20, offset = 0) => {
  try {
    const response = await fetch(
      `${BASE_URL}/pokemon-species?limit=${limit}&offset=${offset}`
    );

    if (!response.ok) {
      throw new Error('Error al obtener las especies de Pokémon');
    }

    return await response.json();
  } catch (error) {
    console.error('Error en getPokemonSpecies:', error);
    throw error;
  }
};

/**
 * Obtiene los detalles de una especie de Pokémon específica
 * @param {string} nameOrId - Nombre o ID de la especie
 * @returns {Promise} Promesa con los detalles de la especie
 */
export const getPokemonSpeciesDetail = async (nameOrId) => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon-species/${nameOrId}`);

    if (!response.ok) {
      throw new Error('Error al obtener los detalles de la especie');
    }

    return await response.json();
  } catch (error) {
    console.error('Error en getPokemonSpeciesDetail:', error);
    throw error;
  }
};

/**
 * Obtiene la cadena de evolución desde una URL
 * @param {string} url - URL de la cadena de evolución
 * @returns {Promise} Promesa con la cadena de evolución
 */
export const getEvolutionChain = async (url) => {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Error al obtener la cadena de evolución');
    }

    return await response.json();
  } catch (error) {
    console.error('Error en getEvolutionChain:', error);
    throw error;
  }
};

/**
 * Obtiene los datos básicos de un Pokémon (para sprites e información adicional)
 * @param {string} nameOrId - Nombre o ID del Pokémon
 * @returns {Promise} Promesa con los datos del Pokémon
 */
export const getPokemon = async (nameOrId) => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon/${nameOrId}`);

    if (!response.ok) {
      throw new Error('Error al obtener los datos del Pokémon');
    }

    return await response.json();
  } catch (error) {
    console.error('Error en getPokemon:', error);
    throw error;
  }
};

/**
 * Procesa la cadena de evolución recursivamente para obtener un array lineal
 * @param {Object} chain - Objeto de cadena de evolución
 * @returns {Array} Array con los nombres de las evoluciones en orden
 */
export const parseEvolutionChain = (chain) => {
  const evolutions = [];

  const extractEvolutions = (node) => {
    if (node.species) {
      evolutions.push({
        name: node.species.name,
        url: node.species.url
      });
    }

    // Procesar todas las evoluciones siguientes
    if (node.evolves_to && node.evolves_to.length > 0) {
      node.evolves_to.forEach(evolution => {
        extractEvolutions(evolution);
      });
    }
  };

  extractEvolutions(chain);
  return evolutions;
};
