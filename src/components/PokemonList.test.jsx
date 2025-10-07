import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import PokemonList from './PokemonList';
import { PokemonProvider } from '../context/PokemonContext';
import * as pokeapi from '../services/pokeapi';

// Mock del módulo de servicios
vi.mock('../services/pokeapi');

// Helper para renderizar con providers
const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <PokemonProvider>
        {component}
      </PokemonProvider>
    </BrowserRouter>
  );
};

describe('PokemonList Component', () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('debería renderizar el título Pokédex', () => {
    vi.mocked(pokeapi.getPokemonSpecies).mockResolvedValue({
      count: 1025,
      results: [],
    });

    renderWithProviders(<PokemonList />);

    expect(screen.getByText('Pokédex')).toBeInTheDocument();
  });

  it('debería mostrar estado de carga mientras se cargan los datos', async () => {
    vi.mocked(pokeapi.getPokemonSpecies).mockImplementation(
      () => new Promise((resolve) => setTimeout(() => resolve({ results: [] }), 100))
    );

    renderWithProviders(<PokemonList />);

    expect(screen.getByText('Cargando Pokémon...')).toBeInTheDocument();
  });

  it('debería cargar y mostrar la lista de Pokémon', async () => {
    const mockData = {
      count: 1025,
      results: [
        { name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon-species/1/' },
        { name: 'ivysaur', url: 'https://pokeapi.co/api/v2/pokemon-species/2/' },
        { name: 'venusaur', url: 'https://pokeapi.co/api/v2/pokemon-species/3/' },
      ],
    };

    vi.mocked(pokeapi.getPokemonSpecies).mockResolvedValue(mockData);

    renderWithProviders(<PokemonList />);

    await waitFor(() => {
      expect(screen.getByText('bulbasaur')).toBeInTheDocument();
      expect(screen.getByText('ivysaur')).toBeInTheDocument();
      expect(screen.getByText('venusaur')).toBeInTheDocument();
    });
  });

  it('debería mostrar el número de Pokémon correctamente', async () => {
    const mockData = {
      count: 1025,
      results: [
        { name: 'pikachu', url: 'https://pokeapi.co/api/v2/pokemon-species/25/' },
      ],
    };

    vi.mocked(pokeapi.getPokemonSpecies).mockResolvedValue(mockData);

    renderWithProviders(<PokemonList />);

    await waitFor(() => {
      expect(screen.getByText('#25')).toBeInTheDocument();
    });
  });

  it('debería mostrar error cuando falla la petición', async () => {
    vi.mocked(pokeapi.getPokemonSpecies).mockRejectedValue(
      new Error('Network error')
    );

    renderWithProviders(<PokemonList />);

    await waitFor(() => {
      expect(
        screen.getByText('Error al cargar los Pokémon. Por favor, intenta de nuevo.')
      ).toBeInTheDocument();
    });
  });

  it('debería mostrar botón de reintentar cuando hay error', async () => {
    vi.mocked(pokeapi.getPokemonSpecies).mockRejectedValue(
      new Error('Network error')
    );

    renderWithProviders(<PokemonList />);

    await waitFor(() => {
      expect(screen.getByText('Reintentar')).toBeInTheDocument();
    });
  });

  it('debería mostrar controles de paginación', async () => {
    const mockData = {
      count: 1025,
      results: [
        { name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon-species/1/' },
      ],
    };

    vi.mocked(pokeapi.getPokemonSpecies).mockResolvedValue(mockData);

    renderWithProviders(<PokemonList />);

    await waitFor(() => {
      expect(screen.getByText('← Anterior')).toBeInTheDocument();
      expect(screen.getByText('Siguiente →')).toBeInTheDocument();
    });
  });

  it('debería mostrar la página actual correctamente', async () => {
    const mockData = {
      count: 1025,
      results: [
        { name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon-species/1/' },
      ],
    };

    vi.mocked(pokeapi.getPokemonSpecies).mockResolvedValue(mockData);

    renderWithProviders(<PokemonList />);

    await waitFor(() => {
      // Página 1 de 52 (1025 / 20 = 51.25, redondeado a 52)
      expect(screen.getByText(/Página 1 de/)).toBeInTheDocument();
    });
  });

  it('debería deshabilitar el botón anterior en la primera página', async () => {
    const mockData = {
      count: 1025,
      results: [
        { name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon-species/1/' },
      ],
    };

    vi.mocked(pokeapi.getPokemonSpecies).mockResolvedValue(mockData);

    renderWithProviders(<PokemonList />);

    await waitFor(() => {
      const anteriorButton = screen.getByText('← Anterior');
      expect(anteriorButton).toBeDisabled();
    });
  });

  it('debería llamar a getPokemonSpecies con los parámetros correctos', async () => {
    const mockData = {
      count: 1025,
      results: [],
    };

    vi.mocked(pokeapi.getPokemonSpecies).mockResolvedValue(mockData);

    renderWithProviders(<PokemonList />);

    await waitFor(() => {
      expect(pokeapi.getPokemonSpecies).toHaveBeenCalledWith(20, 0);
    });
  });

  it('debería renderizar tarjetas de Pokémon con la clase correcta', async () => {
    const mockData = {
      count: 1025,
      results: [
        { name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon-species/1/' },
      ],
    };

    vi.mocked(pokeapi.getPokemonSpecies).mockResolvedValue(mockData);

    renderWithProviders(<PokemonList />);

    await waitFor(() => {
      const cards = document.querySelectorAll('.pokemon-card');
      expect(cards.length).toBeGreaterThan(0);
    });
  });

  it('debería mostrar el grid de Pokémon', async () => {
    const mockData = {
      count: 1025,
      results: [
        { name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon-species/1/' },
        { name: 'ivysaur', url: 'https://pokeapi.co/api/v2/pokemon-species/2/' },
      ],
    };

    vi.mocked(pokeapi.getPokemonSpecies).mockResolvedValue(mockData);

    renderWithProviders(<PokemonList />);

    await waitFor(() => {
      const grid = document.querySelector('.pokemon-grid');
      expect(grid).toBeInTheDocument();
    });
  });

  it('no debería mostrar el grid cuando está cargando', () => {
    vi.mocked(pokeapi.getPokemonSpecies).mockImplementation(
      () => new Promise(() => {}) // Nunca se resuelve
    );

    const { container } = renderWithProviders(<PokemonList />);

    expect(container.querySelector('.pokemon-grid')).not.toBeInTheDocument();
  });

  it('no debería mostrar el grid cuando hay error', async () => {
    vi.mocked(pokeapi.getPokemonSpecies).mockRejectedValue(
      new Error('Error')
    );

    const { container } = renderWithProviders(<PokemonList />);

    await waitFor(() => {
      expect(container.querySelector('.pokemon-grid')).not.toBeInTheDocument();
    });
  });
});
