import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PokemonProvider } from './context/PokemonContext';
import PokemonList from './components/PokemonList';
import PokemonDetail from './components/PokemonDetail';
import './App.css';

/**
 * Componente principal de la aplicación
 * Configura las rutas y el proveedor de contexto
 */
function App() {
  return (
    <PokemonProvider>
      <Router>
        <div className="app">
          <Routes>
            {/* Ruta principal: Listado de Pokémon */}
            <Route path="/" element={<PokemonList />} />

            {/* Ruta de detalle: Información de un Pokémon específico */}
            <Route path="/pokemon/:name" element={<PokemonDetail />} />
          </Routes>
        </div>
      </Router>
    </PokemonProvider>
  );
}

export default App;
