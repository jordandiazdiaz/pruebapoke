import { describe, it, expect } from 'vitest';
import { render, screen, renderHook, act } from '@testing-library/react';
import { PokemonProvider, usePokemon } from './PokemonContext';

// Componente de prueba para usar el contexto
const TestComponent = () => {
  const context = usePokemon();

  return (
    <div>
      <p data-testid="pokemon-list-length">{context.pokemonList.length}</p>
      <p data-testid="loading">{context.loading ? 'loading' : 'not-loading'}</p>
      <p data-testid="error">{context.error || 'no-error'}</p>
      <p data-testid="current-page">{context.currentPage}</p>
      <button onClick={() => context.setCurrentPage(1)}>Next Page</button>
    </div>
  );
};

describe('PokemonContext', () => {

  it('debería proporcionar valores iniciales correctos', () => {
    render(
      <PokemonProvider>
        <TestComponent />
      </PokemonProvider>
    );

    expect(screen.getByTestId('pokemon-list-length')).toHaveTextContent('0');
    expect(screen.getByTestId('loading')).toHaveTextContent('not-loading');
    expect(screen.getByTestId('error')).toHaveTextContent('no-error');
    expect(screen.getByTestId('current-page')).toHaveTextContent('0');
  });

  it('debería actualizar el estado cuando se cambia la página', async () => {
    const { user } = render(
      <PokemonProvider>
        <TestComponent />
      </PokemonProvider>
    );

    const button = screen.getByText('Next Page');
    await act(async () => {
      await button.click();
    });

    expect(screen.getByTestId('current-page')).toHaveTextContent('1');
  });

  it('debería lanzar error si se usa fuera del Provider', () => {
    // Suprimir console.error para esta prueba
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      renderHook(() => usePokemon());
    }).toThrow('usePokemon debe usarse dentro de un PokemonProvider');

    spy.mockRestore();
  });

  it('debería proporcionar todas las funciones del contexto', () => {
    const { result } = renderHook(() => usePokemon(), {
      wrapper: PokemonProvider,
    });

    // Verificar que todas las propiedades existen
    expect(result.current).toHaveProperty('pokemonList');
    expect(result.current).toHaveProperty('setPokemonList');
    expect(result.current).toHaveProperty('loading');
    expect(result.current).toHaveProperty('setLoading');
    expect(result.current).toHaveProperty('error');
    expect(result.current).toHaveProperty('setError');
    expect(result.current).toHaveProperty('currentPage');
    expect(result.current).toHaveProperty('setCurrentPage');
    expect(result.current).toHaveProperty('totalCount');
    expect(result.current).toHaveProperty('setTotalCount');
    expect(result.current).toHaveProperty('itemsPerPage');
    expect(result.current).toHaveProperty('selectedPokemon');
    expect(result.current).toHaveProperty('setSelectedPokemon');
    expect(result.current).toHaveProperty('pokemonDetails');
    expect(result.current).toHaveProperty('setPokemonDetails');
    expect(result.current).toHaveProperty('evolutionChain');
    expect(result.current).toHaveProperty('setEvolutionChain');
  });

  it('debería tener itemsPerPage igual a 20', () => {
    const { result } = renderHook(() => usePokemon(), {
      wrapper: PokemonProvider,
    });

    expect(result.current.itemsPerPage).toBe(20);
  });

  it('debería actualizar el listado de pokémon', () => {
    const { result } = renderHook(() => usePokemon(), {
      wrapper: PokemonProvider,
    });

    const mockPokemonList = [
      { name: 'bulbasaur', url: 'https://example.com/1' },
      { name: 'ivysaur', url: 'https://example.com/2' },
    ];

    act(() => {
      result.current.setPokemonList(mockPokemonList);
    });

    expect(result.current.pokemonList).toEqual(mockPokemonList);
    expect(result.current.pokemonList).toHaveLength(2);
  });

  it('debería actualizar el estado de loading', () => {
    const { result } = renderHook(() => usePokemon(), {
      wrapper: PokemonProvider,
    });

    expect(result.current.loading).toBe(false);

    act(() => {
      result.current.setLoading(true);
    });

    expect(result.current.loading).toBe(true);
  });

  it('debería actualizar el estado de error', () => {
    const { result } = renderHook(() => usePokemon(), {
      wrapper: PokemonProvider,
    });

    expect(result.current.error).toBe(null);

    act(() => {
      result.current.setError('Error de prueba');
    });

    expect(result.current.error).toBe('Error de prueba');
  });

  it('debería actualizar el totalCount', () => {
    const { result } = renderHook(() => usePokemon(), {
      wrapper: PokemonProvider,
    });

    expect(result.current.totalCount).toBe(0);

    act(() => {
      result.current.setTotalCount(1025);
    });

    expect(result.current.totalCount).toBe(1025);
  });

  it('debería actualizar el Pokémon seleccionado', () => {
    const { result } = renderHook(() => usePokemon(), {
      wrapper: PokemonProvider,
    });

    const mockPokemon = {
      name: 'pikachu',
      id: 25,
      color: { name: 'yellow' },
    };

    act(() => {
      result.current.setSelectedPokemon(mockPokemon);
    });

    expect(result.current.selectedPokemon).toEqual(mockPokemon);
  });

  it('debería actualizar los detalles del Pokémon', () => {
    const { result } = renderHook(() => usePokemon(), {
      wrapper: PokemonProvider,
    });

    const mockDetails = {
      sprites: { front_default: 'image.png' },
      types: ['electric'],
    };

    act(() => {
      result.current.setPokemonDetails(mockDetails);
    });

    expect(result.current.pokemonDetails).toEqual(mockDetails);
  });

  it('debería actualizar la cadena de evolución', () => {
    const { result } = renderHook(() => usePokemon(), {
      wrapper: PokemonProvider,
    });

    const mockChain = {
      chain: {
        species: { name: 'bulbasaur' },
      },
    };

    act(() => {
      result.current.setEvolutionChain(mockChain);
    });

    expect(result.current.evolutionChain).toEqual(mockChain);
  });
});
