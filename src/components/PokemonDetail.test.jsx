import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter, MemoryRouter, Route, Routes } from 'react-router-dom';
import PokemonDetail from './PokemonDetail';
import { PokemonProvider } from '../context/PokemonContext';
import * as pokeapi from '../services/pokeapi';

// Mock del módulo de servicios
vi.mock('../services/pokeapi');

// Helper para renderizar con providers y router
const renderWithProviders = (component, initialRoute = '/pokemon/pikachu') => {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <PokemonProvider>
        <Routes>
          <Route path="/pokemon/:name" element={component} />
        </Routes>
      </PokemonProvider>
    </MemoryRouter>
  );
};

describe('PokemonDetail Component', () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('debería mostrar estado de carga inicialmente', () => {
    vi.mocked(pokeapi.getPokemon).mockImplementation(
      () => new Promise(() => {}) // Nunca se resuelve
    );
    vi.mocked(pokeapi.getPokemonSpeciesDetail).mockImplementation(
      () => new Promise(() => {})
    );

    renderWithProviders(<PokemonDetail />);

    expect(screen.getByText('Cargando detalles del Pokémon...')).toBeInTheDocument();
  });

  it('debería cargar y mostrar información del Pokémon', async () => {
    const mockPokemon = {
      id: 25,
      name: 'pikachu',
      sprites: {
        other: {
          'official-artwork': {
            front_default: 'https://example.com/pikachu.png',
          },
        },
      },
    };

    const mockSpecies = {
      id: 25,
      name: 'pikachu',
      color: { name: 'yellow' },
      habitat: { name: 'forest' },
      shape: { name: 'quadruped' },
      generation: { name: 'generation-i' },
      is_legendary: false,
      is_mythical: false,
      flavor_text_entries: [
        {
          flavor_text: 'Cuando varios de estos Pokémon se juntan, su electricidad puede causar tormentas.',
          language: { name: 'es' },
        },
      ],
      evolution_chain: {
        url: 'https://pokeapi.co/api/v2/evolution-chain/10/',
      },
    };

    const mockEvolution = {
      id: 10,
      chain: {
        species: { name: 'pichu', url: 'https://example.com/pichu' },
        evolves_to: [
          {
            species: { name: 'pikachu', url: 'https://example.com/pikachu' },
            evolves_to: [
              {
                species: { name: 'raichu', url: 'https://example.com/raichu' },
                evolves_to: [],
              },
            ],
          },
        ],
      },
    };

    vi.mocked(pokeapi.getPokemon).mockResolvedValue(mockPokemon);
    vi.mocked(pokeapi.getPokemonSpeciesDetail).mockResolvedValue(mockSpecies);
    vi.mocked(pokeapi.getEvolutionChain).mockResolvedValue(mockEvolution);

    renderWithProviders(<PokemonDetail />);

    await waitFor(() => {
      expect(screen.getByText('pikachu')).toBeInTheDocument();
      expect(screen.getByText('#25')).toBeInTheDocument();
    });
  });

  it('debería mostrar el botón de volver', async () => {
    const mockPokemon = {
      id: 25,
      name: 'pikachu',
      sprites: { other: { 'official-artwork': { front_default: '' } } },
    };

    const mockSpecies = {
      id: 25,
      name: 'pikachu',
      color: { name: 'yellow' },
      habitat: { name: 'forest' },
      flavor_text_entries: [],
    };

    vi.mocked(pokeapi.getPokemon).mockResolvedValue(mockPokemon);
    vi.mocked(pokeapi.getPokemonSpeciesDetail).mockResolvedValue(mockSpecies);

    renderWithProviders(<PokemonDetail />);

    await waitFor(() => {
      expect(screen.getByText('← Volver al listado')).toBeInTheDocument();
    });
  });

  it('debería mostrar información básica del Pokémon', async () => {
    const mockPokemon = {
      id: 6,
      name: 'charizard',
      sprites: { other: { 'official-artwork': { front_default: '' } } },
    };

    const mockSpecies = {
      id: 6,
      name: 'charizard',
      color: { name: 'red' },
      habitat: { name: 'mountain' },
      shape: { name: 'upright' },
      generation: { name: 'generation-i' },
      is_legendary: false,
      is_mythical: false,
      flavor_text_entries: [],
    };

    vi.mocked(pokeapi.getPokemon).mockResolvedValue(mockPokemon);
    vi.mocked(pokeapi.getPokemonSpeciesDetail).mockResolvedValue(mockSpecies);

    renderWithProviders(<PokemonDetail />, '/pokemon/charizard');

    await waitFor(() => {
      expect(screen.getByText('Color:')).toBeInTheDocument();
      expect(screen.getByText('red')).toBeInTheDocument();
      expect(screen.getByText('Hábitat:')).toBeInTheDocument();
      expect(screen.getByText('mountain')).toBeInTheDocument();
    });
  });

  it('debería mostrar error cuando falla la carga', async () => {
    vi.mocked(pokeapi.getPokemon).mockRejectedValue(new Error('Error'));
    vi.mocked(pokeapi.getPokemonSpeciesDetail).mockRejectedValue(new Error('Error'));

    renderWithProviders(<PokemonDetail />);

    await waitFor(() => {
      expect(screen.getByText('Error al cargar los detalles del Pokémon')).toBeInTheDocument();
    });
  });

  it('debería mostrar botón de volver cuando hay error', async () => {
    vi.mocked(pokeapi.getPokemon).mockRejectedValue(new Error('Error'));
    vi.mocked(pokeapi.getPokemonSpeciesDetail).mockRejectedValue(new Error('Error'));

    renderWithProviders(<PokemonDetail />);

    await waitFor(() => {
      expect(screen.getByText('Volver al listado')).toBeInTheDocument();
    });
  });

  it('debería mostrar "Sin imagen disponible" cuando no hay sprite', async () => {
    const mockPokemon = {
      id: 25,
      name: 'pikachu',
      sprites: {},
    };

    const mockSpecies = {
      id: 25,
      name: 'pikachu',
      color: { name: 'yellow' },
      habitat: { name: 'forest' },
      flavor_text_entries: [],
    };

    vi.mocked(pokeapi.getPokemon).mockResolvedValue(mockPokemon);
    vi.mocked(pokeapi.getPokemonSpeciesDetail).mockResolvedValue(mockSpecies);

    renderWithProviders(<PokemonDetail />);

    await waitFor(() => {
      expect(screen.getByText('Sin imagen disponible')).toBeInTheDocument();
    });
  });

  it('debería mostrar si el Pokémon es legendario', async () => {
    const mockPokemon = {
      id: 150,
      name: 'mewtwo',
      sprites: { other: { 'official-artwork': { front_default: '' } } },
    };

    const mockSpecies = {
      id: 150,
      name: 'mewtwo',
      color: { name: 'purple' },
      habitat: { name: 'rare' },
      is_legendary: true,
      is_mythical: false,
      flavor_text_entries: [],
    };

    vi.mocked(pokeapi.getPokemon).mockResolvedValue(mockPokemon);
    vi.mocked(pokeapi.getPokemonSpeciesDetail).mockResolvedValue(mockSpecies);

    renderWithProviders(<PokemonDetail />, '/pokemon/mewtwo');

    await waitFor(() => {
      expect(screen.getByText('Es legendario:')).toBeInTheDocument();
      expect(screen.getByText('Sí')).toBeInTheDocument();
    });
  });

  it('debería mostrar la sección de cadena de evolución cuando existe', async () => {
    const mockPokemon = {
      id: 25,
      name: 'pikachu',
      sprites: { other: { 'official-artwork': { front_default: '' } } },
    };

    const mockSpecies = {
      id: 25,
      name: 'pikachu',
      color: { name: 'yellow' },
      habitat: { name: 'forest' },
      flavor_text_entries: [],
      evolution_chain: {
        url: 'https://pokeapi.co/api/v2/evolution-chain/10/',
      },
    };

    const mockEvolution = {
      id: 10,
      chain: {
        species: { name: 'pichu', url: '' },
        evolves_to: [
          {
            species: { name: 'pikachu', url: '' },
            evolves_to: [
              {
                species: { name: 'raichu', url: '' },
                evolves_to: [],
              },
            ],
          },
        ],
      },
    };

    vi.mocked(pokeapi.getPokemon).mockResolvedValue(mockPokemon);
    vi.mocked(pokeapi.getPokemonSpeciesDetail).mockResolvedValue(mockSpecies);
    vi.mocked(pokeapi.getEvolutionChain).mockResolvedValue(mockEvolution);

    renderWithProviders(<PokemonDetail />);

    await waitFor(() => {
      expect(screen.getByText('Cadena de Evolución')).toBeInTheDocument();
    });
  });
});
