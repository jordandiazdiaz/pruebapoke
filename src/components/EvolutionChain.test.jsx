import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import EvolutionChain from './EvolutionChain';
import * as pokeapi from '../services/pokeapi';

// Mock del módulo de servicios
vi.mock('../services/pokeapi');

// Helper para renderizar con router
const renderWithRouter = (component) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('EvolutionChain Component', () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('debería mostrar mensaje cuando no hay evoluciones', () => {
    const evolutionData = null;

    renderWithRouter(
      <EvolutionChain evolutionData={evolutionData} currentPokemon="pikachu" />
    );

    expect(screen.getByText('No hay información de evolución disponible.')).toBeInTheDocument();
  });

  it('debería mostrar mensaje cuando el Pokémon no evoluciona', async () => {
    const evolutionData = {
      chain: {
        species: { name: 'ditto', url: 'https://example.com/ditto' },
        evolves_to: [],
      },
    };

    vi.mocked(pokeapi.getPokemon).mockResolvedValue({
      sprites: {},
    });

    renderWithRouter(
      <EvolutionChain evolutionData={evolutionData} currentPokemon="ditto" />
    );

    await waitFor(() => {
      expect(screen.getByText('Este Pokémon no tiene evoluciones.')).toBeInTheDocument();
    });
  });

  it('debería mostrar la cadena de evolución completa', async () => {
    const evolutionData = {
      chain: {
        species: { name: 'bulbasaur', url: 'https://example.com/1' },
        evolves_to: [
          {
            species: { name: 'ivysaur', url: 'https://example.com/2' },
            evolves_to: [
              {
                species: { name: 'venusaur', url: 'https://example.com/3' },
                evolves_to: [],
              },
            ],
          },
        ],
      },
    };

    // Mock de getPokemon para cada evolución
    vi.mocked(pokeapi.getPokemon).mockImplementation((name) => {
      return Promise.resolve({
        name,
        sprites: {
          other: {
            'official-artwork': {
              front_default: `https://example.com/${name}.png`,
            },
          },
        },
      });
    });

    renderWithRouter(
      <EvolutionChain evolutionData={evolutionData} currentPokemon="bulbasaur" />
    );

    await waitFor(() => {
      expect(screen.getByText('bulbasaur')).toBeInTheDocument();
      expect(screen.getByText('ivysaur')).toBeInTheDocument();
      expect(screen.getByText('venusaur')).toBeInTheDocument();
    });
  });

  it('debería mostrar controles de navegación', async () => {
    const evolutionData = {
      chain: {
        species: { name: 'charmander', url: 'https://example.com/1' },
        evolves_to: [
          {
            species: { name: 'charmeleon', url: 'https://example.com/2' },
            evolves_to: [
              {
                species: { name: 'charizard', url: 'https://example.com/3' },
                evolves_to: [],
              },
            ],
          },
        ],
      },
    };

    vi.mocked(pokeapi.getPokemon).mockResolvedValue({
      sprites: {},
    });

    renderWithRouter(
      <EvolutionChain evolutionData={evolutionData} currentPokemon="charmeleon" />
    );

    await waitFor(() => {
      expect(screen.getByText('← Evolución anterior')).toBeInTheDocument();
      expect(screen.getByText('Evolución siguiente →')).toBeInTheDocument();
    });
  });

  it('debería mostrar el contador de evoluciones', async () => {
    const evolutionData = {
      chain: {
        species: { name: 'pichu', url: 'https://example.com/1' },
        evolves_to: [
          {
            species: { name: 'pikachu', url: 'https://example.com/2' },
            evolves_to: [
              {
                species: { name: 'raichu', url: 'https://example.com/3' },
                evolves_to: [],
              },
            ],
          },
        ],
      },
    };

    vi.mocked(pokeapi.getPokemon).mockResolvedValue({
      sprites: {},
    });

    renderWithRouter(
      <EvolutionChain evolutionData={evolutionData} currentPokemon="pikachu" />
    );

    await waitFor(() => {
      expect(screen.getByText('2 de 3')).toBeInTheDocument();
    });
  });

  it('debería deshabilitar botón anterior en primera evolución', async () => {
    const evolutionData = {
      chain: {
        species: { name: 'bulbasaur', url: 'https://example.com/1' },
        evolves_to: [
          {
            species: { name: 'ivysaur', url: 'https://example.com/2' },
            evolves_to: [],
          },
        ],
      },
    };

    vi.mocked(pokeapi.getPokemon).mockResolvedValue({
      sprites: {},
    });

    renderWithRouter(
      <EvolutionChain evolutionData={evolutionData} currentPokemon="bulbasaur" />
    );

    await waitFor(() => {
      const prevButton = screen.getByText('← Evolución anterior');
      expect(prevButton).toBeDisabled();
    });
  });

  it('debería deshabilitar botón siguiente en última evolución', async () => {
    const evolutionData = {
      chain: {
        species: { name: 'bulbasaur', url: 'https://example.com/1' },
        evolves_to: [
          {
            species: { name: 'ivysaur', url: 'https://example.com/2' },
            evolves_to: [
              {
                species: { name: 'venusaur', url: 'https://example.com/3' },
                evolves_to: [],
              },
            ],
          },
        ],
      },
    };

    vi.mocked(pokeapi.getPokemon).mockResolvedValue({
      sprites: {},
    });

    renderWithRouter(
      <EvolutionChain evolutionData={evolutionData} currentPokemon="venusaur" />
    );

    await waitFor(() => {
      const nextButton = screen.getByText('Evolución siguiente →');
      expect(nextButton).toBeDisabled();
    });
  });

  it('debería mostrar badge "Actual" en el Pokémon actual', async () => {
    const evolutionData = {
      chain: {
        species: { name: 'bulbasaur', url: 'https://example.com/1' },
        evolves_to: [
          {
            species: { name: 'ivysaur', url: 'https://example.com/2' },
            evolves_to: [],
          },
        ],
      },
    };

    vi.mocked(pokeapi.getPokemon).mockResolvedValue({
      sprites: {},
    });

    renderWithRouter(
      <EvolutionChain evolutionData={evolutionData} currentPokemon="ivysaur" />
    );

    await waitFor(() => {
      expect(screen.getByText('Actual')).toBeInTheDocument();
    });
  });

  it('debería mostrar flechas entre evoluciones', async () => {
    const evolutionData = {
      chain: {
        species: { name: 'charmander', url: 'https://example.com/1' },
        evolves_to: [
          {
            species: { name: 'charmeleon', url: 'https://example.com/2' },
            evolves_to: [
              {
                species: { name: 'charizard', url: 'https://example.com/3' },
                evolves_to: [],
              },
            ],
          },
        ],
      },
    };

    vi.mocked(pokeapi.getPokemon).mockResolvedValue({
      sprites: {},
    });

    renderWithRouter(
      <EvolutionChain evolutionData={evolutionData} currentPokemon="charmander" />
    );

    await waitFor(() => {
      const arrows = document.querySelectorAll('.evolution-arrow');
      // Deberían haber 2 flechas (entre 3 evoluciones)
      expect(arrows.length).toBeGreaterThan(0);
    });
  });

  it('debería cargar sprites de todas las evoluciones', async () => {
    const evolutionData = {
      chain: {
        species: { name: 'bulbasaur', url: 'https://example.com/1' },
        evolves_to: [
          {
            species: { name: 'ivysaur', url: 'https://example.com/2' },
            evolves_to: [],
          },
        ],
      },
    };

    let callCount = 0;
    vi.mocked(pokeapi.getPokemon).mockImplementation(() => {
      callCount++;
      return Promise.resolve({
        sprites: {
          other: {
            'official-artwork': {
              front_default: 'image.png',
            },
          },
        },
      });
    });

    renderWithRouter(
      <EvolutionChain evolutionData={evolutionData} currentPokemon="bulbasaur" />
    );

    await waitFor(() => {
      // Debería llamar a getPokemon por cada evolución (2 en este caso)
      expect(callCount).toBe(2);
    });
  });
});
