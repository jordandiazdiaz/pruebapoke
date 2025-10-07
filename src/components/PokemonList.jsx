import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePokemon } from '../context/PokemonContext';
import { getPokemonSpecies } from '../services/pokeapi';
import './PokemonList.css';

/**
 * Componente que muestra el listado paginado de especies de Pokémon
 */
const PokemonList = () => {
  const navigate = useNavigate();
  const {
    pokemonList,
    setPokemonList,
    loading,
    setLoading,
    error,
    setError,
    currentPage,
    setCurrentPage,
    totalCount,
    setTotalCount,
    itemsPerPage,
  } = usePokemon();

  // Cargar los Pokémon cuando cambia la página
  useEffect(() => {
    loadPokemon();
  }, [currentPage]);

  /**
   * Carga los Pokémon de la página actual
   */
  const loadPokemon = async () => {
    setLoading(true);
    setError(null);

    try {
      const offset = currentPage * itemsPerPage;
      const data = await getPokemonSpecies(itemsPerPage, offset);

      setPokemonList(data.results);
      setTotalCount(data.count);
    } catch (err) {
      setError('Error al cargar los Pokémon. Por favor, intenta de nuevo.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Navega a la página de detalles de un Pokémon
   * @param {string} name - Nombre del Pokémon
   */
  const handlePokemonClick = (name) => {
    navigate(`/pokemon/${name}`);
  };

  /**
   * Navega a la página anterior
   */
  const handlePreviousPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  /**
   * Navega a la página siguiente
   */
  const handleNextPage = () => {
    const totalPages = Math.ceil(totalCount / itemsPerPage);
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  // Calcular el total de páginas
  const totalPages = Math.ceil(totalCount / itemsPerPage);

  return (
    <div className="pokemon-list-container">
      <h1>Pokédex</h1>

      {/* Mostrar estado de carga */}
      {loading && (
        <div className="loading">
          <p>Cargando Pokémon...</p>
        </div>
      )}

      {/* Mostrar errores */}
      {error && (
        <div className="error">
          <p>{error}</p>
          <button onClick={loadPokemon}>Reintentar</button>
        </div>
      )}

      {/* Listado de Pokémon */}
      {!loading && !error && (
        <>
          <div className="pokemon-grid">
            {pokemonList.map((pokemon) => (
              <div
                key={pokemon.name}
                className="pokemon-card"
                onClick={() => handlePokemonClick(pokemon.name)}
              >
                <div className="pokemon-card-content">
                  <h3>{pokemon.name}</h3>
                  <p className="pokemon-number">
                    #{pokemon.url.split('/').slice(-2, -1)[0]}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Controles de paginación */}
          <div className="pagination">
            <button
              onClick={handlePreviousPage}
              disabled={currentPage === 0}
              className="pagination-button"
            >
              ← Anterior
            </button>

            <span className="page-info">
              Página {currentPage + 1} de {totalPages}
            </span>

            <button
              onClick={handleNextPage}
              disabled={currentPage >= totalPages - 1}
              className="pagination-button"
            >
              Siguiente →
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default PokemonList;
