import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { parseEvolutionChain, getPokemon } from '../services/pokeapi';
import './EvolutionChain.css';

/**
 * Componente que muestra la cadena de evolución de un Pokémon
 * con navegación entre las diferentes evoluciones
 */
const EvolutionChain = ({ evolutionData, currentPokemon }) => {
  const navigate = useNavigate();
  const [evolutions, setEvolutions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sprites, setSprites] = useState({});

  // Procesar la cadena de evolución cuando cambia
  useEffect(() => {
    if (evolutionData && evolutionData.chain) {
      const evolutionList = parseEvolutionChain(evolutionData.chain);
      setEvolutions(evolutionList);

      // Encontrar el índice del Pokémon actual
      const index = evolutionList.findIndex(
        (evo) => evo.name === currentPokemon
      );
      setCurrentIndex(index >= 0 ? index : 0);

      // Cargar sprites de todas las evoluciones
      loadSprites(evolutionList);
    }
  }, [evolutionData, currentPokemon]);

  /**
   * Carga los sprites de todas las evoluciones
   * @param {Array} evolutionList - Lista de evoluciones
   */
  const loadSprites = async (evolutionList) => {
    const spriteData = {};

    for (const evolution of evolutionList) {
      try {
        const pokemon = await getPokemon(evolution.name);
        spriteData[evolution.name] =
          pokemon.sprites?.other?.['official-artwork']?.front_default ||
          pokemon.sprites?.front_default;
      } catch (error) {
        console.error(`Error cargando sprite de ${evolution.name}:`, error);
      }
    }

    setSprites(spriteData);
  };

  /**
   * Navega a la evolución anterior
   */
  const handlePrevious = () => {
    if (currentIndex > 0) {
      const previousEvolution = evolutions[currentIndex - 1];
      navigate(`/pokemon/${previousEvolution.name}`);
    }
  };

  /**
   * Navega a la evolución siguiente
   */
  const handleNext = () => {
    if (currentIndex < evolutions.length - 1) {
      const nextEvolution = evolutions[currentIndex + 1];
      navigate(`/pokemon/${nextEvolution.name}`);
    }
  };

  /**
   * Navega a una evolución específica
   * @param {string} name - Nombre de la evolución
   */
  const handleEvolutionClick = (name) => {
    if (name !== currentPokemon) {
      navigate(`/pokemon/${name}`);
    }
  };

  // Si no hay evoluciones, no mostrar nada
  if (!evolutions.length) {
    return <p>No hay información de evolución disponible.</p>;
  }

  // Si solo hay una evolución (no evoluciona)
  if (evolutions.length === 1) {
    return <p>Este Pokémon no tiene evoluciones.</p>;
  }

  return (
    <div className="evolution-chain-container">
      {/* Navegación entre evoluciones */}
      <div className="evolution-navigation">
        <button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="nav-button"
        >
          ← Evolución anterior
        </button>

        <span className="evolution-counter">
          {currentIndex + 1} de {evolutions.length}
        </span>

        <button
          onClick={handleNext}
          disabled={currentIndex === evolutions.length - 1}
          className="nav-button"
        >
          Evolución siguiente →
        </button>
      </div>

      {/* Lista completa de evoluciones */}
      <div className="evolution-list">
        {evolutions.map((evolution, index) => (
          <div key={evolution.name} className="evolution-item-wrapper">
            <div
              className={`evolution-item ${
                evolution.name === currentPokemon ? 'current' : ''
              }`}
              onClick={() => handleEvolutionClick(evolution.name)}
            >
              {sprites[evolution.name] ? (
                <img
                  src={sprites[evolution.name]}
                  alt={evolution.name}
                  className="evolution-sprite"
                />
              ) : (
                <div className="evolution-sprite-placeholder">Cargando...</div>
              )}
              <p className="evolution-name">{evolution.name}</p>
              {evolution.name === currentPokemon && (
                <span className="current-badge">Actual</span>
              )}
            </div>

            {/* Flecha entre evoluciones */}
            {index < evolutions.length - 1 && (
              <div className="evolution-arrow">→</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default EvolutionChain;
