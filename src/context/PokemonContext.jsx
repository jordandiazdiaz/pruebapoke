import { createContext, useContext, useState } from 'react';

// Crear el contexto
const PokemonContext = createContext();

/**
 * Hook personalizado para usar el contexto de Pokémon
 * @returns {Object} Contexto de Pokémon
 */
export const usePokemon = () => {
  const context = useContext(PokemonContext);
  if (!context) {
    throw new Error('usePokemon debe usarse dentro de un PokemonProvider');
  }
  return context;
};

/**
 * Proveedor del contexto de Pokémon
 * Maneja el estado global de la aplicación
 */
export const PokemonProvider = ({ children }) => {
  // Estado para el listado de Pokémon
  const [pokemonList, setPokemonList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Estado para la paginación
  const [currentPage, setCurrentPage] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const itemsPerPage = 20;

  // Estado para el Pokémon seleccionado
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [pokemonDetails, setPokemonDetails] = useState(null);
  const [evolutionChain, setEvolutionChain] = useState(null);

  // Valor del contexto
  const value = {
    // Estado del listado
    pokemonList,
    setPokemonList,
    loading,
    setLoading,
    error,
    setError,

    // Paginación
    currentPage,
    setCurrentPage,
    totalCount,
    setTotalCount,
    itemsPerPage,

    // Pokémon seleccionado
    selectedPokemon,
    setSelectedPokemon,
    pokemonDetails,
    setPokemonDetails,
    evolutionChain,
    setEvolutionChain,
  };

  return (
    <PokemonContext.Provider value={value}>
      {children}
    </PokemonContext.Provider>
  );
};
