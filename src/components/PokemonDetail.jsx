import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePokemon } from '../context/PokemonContext';
import {
  getPokemonSpeciesDetail,
  getEvolutionChain,
  getPokemon,
} from '../services/pokeapi';
import EvolutionChain from './EvolutionChain';
import './PokemonDetail.css';

/**
 * Componente que muestra los detalles completos de un Pokémon
 * incluyendo su información básica y cadena de evolución
 */
const PokemonDetail = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  const { setSelectedPokemon } = usePokemon();

  // Estados locales para los detalles del Pokémon
  const [pokemonData, setPokemonData] = useState(null);
  const [speciesData, setSpeciesData] = useState(null);
  const [evolutionData, setEvolutionData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Cargar datos del Pokémon cuando cambia el nombre
  useEffect(() => {
    if (name) {
      loadPokemonData(name);
    }
  }, [name]);

  /**
   * Carga todos los datos del Pokémon
   * @param {string} pokemonName - Nombre del Pokémon a cargar
   */
  const loadPokemonData = async (pokemonName) => {
    setLoading(true);
    setError(null);

    try {
      // Cargar datos básicos del Pokémon (para sprites)
      const pokemon = await getPokemon(pokemonName);
      setPokemonData(pokemon);

      // Cargar datos de la especie
      const species = await getPokemonSpeciesDetail(pokemonName);
      setSpeciesData(species);
      setSelectedPokemon(species);

      // Cargar cadena de evolución si existe
      if (species.evolution_chain && species.evolution_chain.url) {
        const evolution = await getEvolutionChain(species.evolution_chain.url);
        setEvolutionData(evolution);
      }
    } catch (err) {
      setError('Error al cargar los detalles del Pokémon');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Navega de vuelta al listado principal
   */
  const handleBack = () => {
    navigate('/');
  };

  /**
   * Obtiene la descripción en español del Pokémon
   * @returns {string} Descripción del Pokémon
   */
  const getSpanishDescription = () => {
    if (!speciesData || !speciesData.flavor_text_entries) return '';

    // Buscar descripción en español
    const spanishEntry = speciesData.flavor_text_entries.find(
      (entry) => entry.language.name === 'es'
    );

    // Si no hay en español, buscar en inglés
    const englishEntry = speciesData.flavor_text_entries.find(
      (entry) => entry.language.name === 'en'
    );

    const entry = spanishEntry || englishEntry;
    return entry ? entry.flavor_text.replace(/\f/g, ' ') : '';
  };

  // Renderizar estado de carga
  if (loading) {
    return (
      <div className="pokemon-detail-container">
        <div className="loading">
          <p>Cargando detalles del Pokémon...</p>
        </div>
      </div>
    );
  }

  // Renderizar error
  if (error) {
    return (
      <div className="pokemon-detail-container">
        <div className="error">
          <p>{error}</p>
          <button onClick={handleBack}>Volver al listado</button>
        </div>
      </div>
    );
  }

  // Renderizar detalles del Pokémon
  return (
    <div className="pokemon-detail-container">
      <button onClick={handleBack} className="back-button">
        ← Volver al listado
      </button>

      {pokemonData && speciesData && (
        <div className="pokemon-detail-content">
          {/* Encabezado con información principal */}
          <div className="pokemon-header">
            <div className="pokemon-image-section">
              {pokemonData.sprites?.other?.['official-artwork']?.front_default ? (
                <img
                  src={pokemonData.sprites.other['official-artwork'].front_default}
                  alt={speciesData.name}
                  className="pokemon-image"
                />
              ) : (
                <div className="no-image">Sin imagen disponible</div>
              )}
            </div>

            <div className="pokemon-info-section">
              <h1 className="pokemon-name">{speciesData.name}</h1>
              <p className="pokemon-id">#{pokemonData.id}</p>

              <div className="info-grid">
                <div className="info-item">
                  <span className="info-label">Color:</span>
                  <span className="info-value">{speciesData.color?.name || 'N/A'}</span>
                </div>

                <div className="info-item">
                  <span className="info-label">Hábitat:</span>
                  <span className="info-value">
                    {speciesData.habitat?.name || 'Desconocido'}
                  </span>
                </div>

                <div className="info-item">
                  <span className="info-label">Forma:</span>
                  <span className="info-value">
                    {speciesData.shape?.name || 'N/A'}
                  </span>
                </div>

                <div className="info-item">
                  <span className="info-label">Generación:</span>
                  <span className="info-value">
                    {speciesData.generation?.name?.replace('generation-', '') || 'N/A'}
                  </span>
                </div>

                <div className="info-item">
                  <span className="info-label">Es legendario:</span>
                  <span className="info-value">
                    {speciesData.is_legendary ? 'Sí' : 'No'}
                  </span>
                </div>

                <div className="info-item">
                  <span className="info-label">Es mítico:</span>
                  <span className="info-value">
                    {speciesData.is_mythical ? 'Sí' : 'No'}
                  </span>
                </div>
              </div>

              {/* Descripción */}
              <div className="pokemon-description">
                <h3>Descripción:</h3>
                <p>{getSpanishDescription()}</p>
              </div>
            </div>
          </div>

          {/* Cadena de evolución */}
          {evolutionData && (
            <div className="evolution-section">
              <h2>Cadena de Evolución</h2>
              <EvolutionChain evolutionData={evolutionData} currentPokemon={name} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PokemonDetail;
