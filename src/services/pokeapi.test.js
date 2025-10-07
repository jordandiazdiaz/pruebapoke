import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  getPokemonSpecies,
  getPokemonSpeciesDetail,
  getEvolutionChain,
  getPokemon,
  parseEvolutionChain,
} from './pokeapi';

// Describir el conjunto de pruebas para el servicio de PokeAPI
describe('PokeAPI Service', () => {

  beforeEach(() => {
    // Limpiar todos los mocks antes de cada prueba
    vi.clearAllMocks();
  });

  // Pruebas para getPokemonSpecies
  describe('getPokemonSpecies', () => {
    it('debería obtener el listado de especies con parámetros correctos', async () => {
      // Mock de la respuesta
      const mockResponse = {
        count: 1025,
        next: 'https://pokeapi.co/api/v2/pokemon-species?offset=20&limit=20',
        previous: null,
        results: [
          { name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon-species/1/' },
          { name: 'ivysaur', url: 'https://pokeapi.co/api/v2/pokemon-species/2/' },
        ],
      };

      global.fetch = vi.fn(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve(mockResponse),
        })
      );

      const result = await getPokemonSpecies(20, 0);

      expect(global.fetch).toHaveBeenCalledWith(
        'https://pokeapi.co/api/v2/pokemon-species?limit=20&offset=0'
      );
      expect(result).toEqual(mockResponse);
      expect(result.results).toHaveLength(2);
    });

    it('debería manejar errores en la petición', async () => {
      global.fetch = vi.fn(() =>
        Promise.resolve({
          ok: false,
          status: 404,
        })
      );

      await expect(getPokemonSpecies()).rejects.toThrow(
        'Error al obtener las especies de Pokémon'
      );
    });

    it('debería usar valores por defecto si no se pasan parámetros', async () => {
      global.fetch = vi.fn(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve({ results: [] }),
        })
      );

      await getPokemonSpecies();

      expect(global.fetch).toHaveBeenCalledWith(
        'https://pokeapi.co/api/v2/pokemon-species?limit=20&offset=0'
      );
    });
  });

  // Pruebas para getPokemonSpeciesDetail
  describe('getPokemonSpeciesDetail', () => {
    it('debería obtener detalles de una especie por nombre', async () => {
      const mockSpecies = {
        id: 25,
        name: 'pikachu',
        color: { name: 'yellow' },
        habitat: { name: 'forest' },
        is_legendary: false,
      };

      global.fetch = vi.fn(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve(mockSpecies),
        })
      );

      const result = await getPokemonSpeciesDetail('pikachu');

      expect(global.fetch).toHaveBeenCalledWith(
        'https://pokeapi.co/api/v2/pokemon-species/pikachu'
      );
      expect(result).toEqual(mockSpecies);
      expect(result.name).toBe('pikachu');
    });

    it('debería manejar errores al obtener detalles', async () => {
      global.fetch = vi.fn(() =>
        Promise.resolve({
          ok: false,
        })
      );

      await expect(getPokemonSpeciesDetail('invalid')).rejects.toThrow(
        'Error al obtener los detalles de la especie'
      );
    });
  });

  // Pruebas para getEvolutionChain
  describe('getEvolutionChain', () => {
    it('debería obtener la cadena de evolución desde una URL', async () => {
      const mockChain = {
        id: 1,
        chain: {
          species: { name: 'bulbasaur' },
          evolves_to: [
            {
              species: { name: 'ivysaur' },
              evolves_to: [
                {
                  species: { name: 'venusaur' },
                  evolves_to: [],
                },
              ],
            },
          ],
        },
      };

      global.fetch = vi.fn(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve(mockChain),
        })
      );

      const result = await getEvolutionChain(
        'https://pokeapi.co/api/v2/evolution-chain/1/'
      );

      expect(result).toEqual(mockChain);
    });

    it('debería manejar errores en la cadena de evolución', async () => {
      global.fetch = vi.fn(() =>
        Promise.resolve({
          ok: false,
        })
      );

      await expect(
        getEvolutionChain('https://pokeapi.co/api/v2/evolution-chain/999/')
      ).rejects.toThrow('Error al obtener la cadena de evolución');
    });
  });

  // Pruebas para getPokemon
  describe('getPokemon', () => {
    it('debería obtener datos del Pokémon incluyendo sprites', async () => {
      const mockPokemon = {
        id: 25,
        name: 'pikachu',
        sprites: {
          front_default: 'https://example.com/pikachu.png',
          other: {
            'official-artwork': {
              front_default: 'https://example.com/pikachu-official.png',
            },
          },
        },
      };

      global.fetch = vi.fn(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve(mockPokemon),
        })
      );

      const result = await getPokemon('pikachu');

      expect(global.fetch).toHaveBeenCalledWith(
        'https://pokeapi.co/api/v2/pokemon/pikachu'
      );
      expect(result.sprites).toBeDefined();
    });
  });

  // Pruebas para parseEvolutionChain
  describe('parseEvolutionChain', () => {
    it('debería parsear una cadena de evolución lineal', () => {
      const chain = {
        species: { name: 'bulbasaur', url: 'https://example.com/1/' },
        evolves_to: [
          {
            species: { name: 'ivysaur', url: 'https://example.com/2/' },
            evolves_to: [
              {
                species: { name: 'venusaur', url: 'https://example.com/3/' },
                evolves_to: [],
              },
            ],
          },
        ],
      };

      const result = parseEvolutionChain(chain);

      expect(result).toHaveLength(3);
      expect(result[0].name).toBe('bulbasaur');
      expect(result[1].name).toBe('ivysaur');
      expect(result[2].name).toBe('venusaur');
    });

    it('debería parsear una cadena con múltiples evoluciones (Eevee)', () => {
      const chain = {
        species: { name: 'eevee', url: 'https://example.com/1/' },
        evolves_to: [
          {
            species: { name: 'vaporeon', url: 'https://example.com/2/' },
            evolves_to: [],
          },
          {
            species: { name: 'jolteon', url: 'https://example.com/3/' },
            evolves_to: [],
          },
          {
            species: { name: 'flareon', url: 'https://example.com/4/' },
            evolves_to: [],
          },
        ],
      };

      const result = parseEvolutionChain(chain);

      expect(result).toHaveLength(4);
      expect(result[0].name).toBe('eevee');
      expect(result.some((evo) => evo.name === 'vaporeon')).toBe(true);
      expect(result.some((evo) => evo.name === 'jolteon')).toBe(true);
      expect(result.some((evo) => evo.name === 'flareon')).toBe(true);
    });

    it('debería manejar cadenas sin evoluciones', () => {
      const chain = {
        species: { name: 'ditto', url: 'https://example.com/1/' },
        evolves_to: [],
      };

      const result = parseEvolutionChain(chain);

      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('ditto');
    });
  });
});
