# Pokédex - Aplicación React

Aplicación web desarrollada en React que permite explorar información de Pokémon usando la API pública de [PokeAPI](https://pokeapi.co/).

## 📋 Características

- **Listado paginado de Pokémon**: Explora todos los Pokémon disponibles con navegación por páginas
- **Información detallada**: Visualiza datos completos de cada Pokémon incluyendo:
  - Nombre, color, hábitat y forma
  - Generación, tipo legendario/mítico
  - Descripción en español (o inglés si no está disponible)
  - Imagen oficial de alta calidad
- **Cadena de evolución**:
  - Visualización completa de la cadena evolutiva
  - Navegación entre evoluciones (anterior/siguiente)
  - Indicador visual del Pokémon actual
- **Estados de carga y error**: Manejo apropiado de estados durante las peticiones a la API
- **Diseño responsivo**: Interfaz adaptable a diferentes tamaños de pantalla

## 🛠️ Tecnologías Utilizadas

- **React 18** - Biblioteca de interfaz de usuario
- **Vite** - Herramienta de construcción y desarrollo
- **React Router DOM** - Enrutamiento de la aplicación
- **React Context API** - Manejo de estado global
- **CSS3** - Estilos personalizados
- **PokeAPI** - API pública de Pokémon

## 📦 Instalación

### Prerrequisitos

- Node.js (versión 16 o superior)
- npm o yarn

### Pasos de instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/jordandiazdiaz/pokemosprueba.git
cd pokemosprueba
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Ejecutar en modo desarrollo**
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 🚀 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Crea la versión de producción
- `npm run preview` - Previsualiza la versión de producción
- `npm run lint` - Ejecuta el linter de código
- `npm run test` - Ejecuta las pruebas unitarias
- `npm run test:ui` - Ejecuta las pruebas con interfaz gráfica
- `npm run test:coverage` - Ejecuta las pruebas con reporte de cobertura

## 📁 Estructura del Proyecto

```
pokemosprueba/
├── src/
│   ├── components/          # Componentes React
│   │   ├── PokemonList.jsx       # Listado con paginación
│   │   ├── PokemonList.css
│   │   ├── PokemonDetail.jsx     # Detalles del Pokémon
│   │   ├── PokemonDetail.css
│   │   ├── EvolutionChain.jsx    # Cadena de evolución
│   │   └── EvolutionChain.css
│   ├── context/             # Contextos de React
│   │   └── PokemonContext.jsx    # Estado global
│   ├── services/            # Servicios de API
│   │   └── pokeapi.js            # Funciones para PokeAPI
│   ├── App.jsx              # Componente principal
│   ├── App.css
│   ├── main.jsx             # Punto de entrada
│   └── index.css            # Estilos globales
├── public/                  # Archivos estáticos
├── package.json
└── README.md
```

## 🎯 Funcionalidades Principales

### 1. Listado de Pokémon
- Muestra 20 Pokémon por página
- Navegación entre páginas (anterior/siguiente)
- Indicador de página actual
- Click en cualquier Pokémon para ver detalles

### 2. Detalles del Pokémon
- Información completa de la especie
- Imagen de alta calidad
- Descripción del Pokémon
- Botón para volver al listado

### 3. Cadena de Evolución
- Visualización gráfica de todas las evoluciones
- Navegación secuencial entre evoluciones
- Sprites de cada evolución
- Resaltado del Pokémon actual en la cadena

## 🔧 Decisiones Técnicas

### Manejo de Estado
Se utilizó **React Context API** para el manejo de estado global, ya que:
- Es nativo de React (no requiere dependencias adicionales)
- Suficiente para las necesidades del proyecto
- Fácil de implementar y mantener

### Estructura de Componentes
- **Componentes funcionales** con hooks
- **Separación de responsabilidades**: cada componente tiene su propio CSS
- **Reutilización**: funciones auxiliares en el servicio de API

### Manejo de Errores
- Estados de carga visual para mejor UX
- Mensajes de error claros y en español
- Botones de reintentar cuando fallan las peticiones

## 🧪 Pruebas Unitarias

El proyecto incluye pruebas unitarias completas utilizando **Vitest** y **React Testing Library**.

### Cobertura de Pruebas

- ✅ **Servicios API** (`pokeapi.js`) - 11 pruebas
  - Pruebas de peticiones exitosas
  - Manejo de errores
  - Parseo de cadenas de evolución
  - Validación de parámetros

- ✅ **Context** (`PokemonContext.jsx`) - 12 pruebas
  - Valores iniciales
  - Actualización de estados
  - Manejo de providers
  - Validación de propiedades

- ✅ **Componentes React** - 33 pruebas
  - `PokemonList`: Listado, paginación, estados de carga/error
  - `PokemonDetail`: Detalles, información, sprites
  - `EvolutionChain`: Cadena de evolución, navegación

### Ejecutar Pruebas

```bash
# Ejecutar todas las pruebas
npm run test

# Ejecutar pruebas con interfaz gráfica
npm run test:ui

# Ejecutar pruebas con cobertura
npm run test:coverage
```

### Archivos de Prueba

```
src/
├── services/
│   └── pokeapi.test.js
├── context/
│   └── PokemonContext.test.jsx
├── components/
│   ├── PokemonList.test.jsx
│   ├── PokemonDetail.test.jsx
│   └── EvolutionChain.test.jsx
└── setupTests.js
```

## 🎨 Diseño

- Paleta de colores moderna con gradientes
- Tarjetas con efectos hover para mejor interactividad
- Diseño responsivo para móviles y escritorio
- Tipografía clara y legible

## 📝 Commits

El proyecto incluye commits lógicos que muestran el flujo de desarrollo:
1. Configuración inicial del proyecto
2. Implementación de servicios API
3. Creación de componentes
4. Estilos y mejoras visuales
5. Documentación

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:
1. Fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit de tus cambios (`git commit -m 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🙏 Agradecimientos

- [PokeAPI](https://pokeapi.co/) por proporcionar la API pública de Pokémon
- Comunidad de React por las excelentes herramientas y documentación
