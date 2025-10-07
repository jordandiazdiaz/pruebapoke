# Guía de Uso - Colección Postman para Pokédex

Esta colección de Postman te permite probar todos los endpoints de PokeAPI que utiliza el proyecto Pokédex React.

## 📦 Archivos Incluidos

- `Pokedex_API_Collection.postman_collection.json` - Colección con todos los endpoints
- `Pokedex_Environment.postman_environment.json` - Entorno con variables configuradas
- `POSTMAN_GUIDE.md` - Esta guía de uso

## 🚀 Importar en Postman

### 1. Importar la Colección

1. Abre Postman
2. Haz clic en **Import** (botón en la parte superior izquierda)
3. Arrastra el archivo `Pokedex_API_Collection.postman_collection.json` o haz clic en "Upload Files"
4. Haz clic en **Import**

### 2. Importar el Entorno (Opcional)

1. Haz clic en **Import** nuevamente
2. Arrastra el archivo `Pokedex_Environment.postman_environment.json`
3. Haz clic en **Import**
4. Selecciona el entorno "Pokédex - PokeAPI Environment" en el selector de entornos (esquina superior derecha)

## 📋 Estructura de la Colección

La colección está organizada en 5 carpetas principales:

### 1. **Listado de Especies**
Endpoints para obtener el listado paginado de Pokémon:
- Primera página (20 especies)
- Segunda página (paginación)
- Todas las especies (para conocer el total)

**Uso en la app**: Componente `PokemonList.jsx`

### 2. **Detalles de Especie**
Obtener información completa de un Pokémon específico:
- Por nombre (ej: "pikachu", "charizard")
- Por ID numérico (ej: 1, 25, 150)

**Campos importantes**:
- `color` - Color del Pokémon
- `habitat` - Hábitat natural
- `generation` - Generación a la que pertenece
- `flavor_text_entries` - Descripciones en diferentes idiomas
- `evolution_chain.url` - URL de la cadena de evolución
- `is_legendary` / `is_mythical` - Si es legendario o mítico

**Uso en la app**: Componente `PokemonDetail.jsx`

### 3. **Datos de Pokémon (Sprites)**
Obtener sprites e imágenes del Pokémon:
- Por nombre o ID
- Contiene múltiples versiones de sprites

**Campos importantes**:
- `sprites.other.official-artwork.front_default` - Imagen oficial de alta calidad
- `sprites.front_default` - Sprite pixelado clásico
- `types` - Tipos del Pokémon (fuego, agua, etc.)
- `abilities` - Habilidades

**Uso en la app**: `PokemonDetail.jsx` y `EvolutionChain.jsx`

### 4. **Cadena de Evolución**
Obtener la cadena completa de evoluciones:
- Se accede por ID (obtenido del endpoint de especies)
- Estructura recursiva con todas las evoluciones

**Estructura de respuesta**:
```json
{
  "chain": {
    "species": { "name": "bulbasaur" },
    "evolves_to": [
      {
        "species": { "name": "ivysaur" },
        "evolves_to": [
          {
            "species": { "name": "venusaur" },
            "evolves_to": []
          }
        ]
      }
    ]
  }
}
```

**Uso en la app**: Componente `EvolutionChain.jsx`

### 5. **Flujo Completo de Ejemplo**
Secuencia de peticiones que simula el uso real de la aplicación:

1. **PASO 1**: Listar especies (página 1)
2. **PASO 2**: Usuario hace clic en Charizard → obtener detalles de especie
3. **PASO 3**: Obtener sprite/imagen de Charizard
4. **PASO 4**: Obtener cadena de evolución (Charmander → Charmeleon → Charizard)
5. **PASO 5**: Usuario navega a evolución anterior → cargar Charmeleon

## 🎯 Casos de Uso Comunes

### Probar la Paginación

1. Ejecuta: **"Obtener primera página (20 especies)"**
2. Observa el campo `count` (total de especies)
3. Observa los campos `next` y `previous` (URLs de navegación)
4. Ejecuta: **"Obtener segunda página"**
5. Compara los resultados

### Explorar un Pokémon Completo

1. Ejecuta: **"Obtener detalles de Charizard"** (Detalles de Especie)
2. Copia la URL del campo `evolution_chain.url`
3. Extrae el ID de la URL (ej: `/evolution-chain/2/` → ID = 2)
4. Ejecuta: **"Cadena de evolución de Charmander (ID 2)"**
5. Ejecuta: **"Obtener datos de Charizard (sprites)"** para ver su imagen

### Probar Pokémon con Múltiples Evoluciones

Prueba con Eevee que tiene 8 evoluciones diferentes:

1. **"Obtener detalles de Eevee"**
2. **"Cadena de evolución de Eevee (ID 67)"**
3. Observa la estructura con múltiples ramas

## 📊 Respuestas de Ejemplo

### Listado de Especies
```json
{
  "count": 1025,
  "next": "https://pokeapi.co/api/v2/pokemon-species?offset=20&limit=20",
  "previous": null,
  "results": [
    {
      "name": "bulbasaur",
      "url": "https://pokeapi.co/api/v2/pokemon-species/1/"
    },
    ...
  ]
}
```

### Detalles de Especie (Pikachu)
```json
{
  "id": 25,
  "name": "pikachu",
  "color": { "name": "yellow" },
  "habitat": { "name": "forest" },
  "generation": { "name": "generation-i" },
  "is_legendary": false,
  "is_mythical": false,
  "evolution_chain": {
    "url": "https://pokeapi.co/api/v2/evolution-chain/10/"
  },
  "flavor_text_entries": [
    {
      "flavor_text": "Cuando varios de estos Pokémon se juntan...",
      "language": { "name": "es" }
    }
  ]
}
```

### Sprites de Pokémon
```json
{
  "id": 25,
  "name": "pikachu",
  "sprites": {
    "front_default": "https://raw.githubusercontent.com/.../pikachu.png",
    "other": {
      "official-artwork": {
        "front_default": "https://raw.githubusercontent.com/.../25.png"
      }
    }
  }
}
```

## 🔍 Variables de Entorno

Si importaste el archivo de entorno, puedes usar estas variables:

- `{{base_url}}` - URL base de la API (https://pokeapi.co/api/v2)
- `{{limit}}` - Límite de resultados por página (20)
- `{{offset}}` - Índice de inicio para paginación (0)

## 💡 Tips y Recomendaciones

1. **Rate Limiting**: PokeAPI es gratuita y tiene límites de peticiones. Usa con moderación.

2. **Cache**: PokeAPI recomienda cachear las respuestas ya que los datos no cambian frecuentemente.

3. **Nombres en minúsculas**: Todos los nombres de Pokémon deben estar en minúsculas (ej: "pikachu", no "Pikachu").

4. **IDs numéricos**: Puedes usar IDs o nombres indistintamente en la mayoría de endpoints.

5. **Explorar**: La API tiene muchos más endpoints no usados en este proyecto:
   - `/type/` - Tipos de Pokémon
   - `/ability/` - Habilidades
   - `/move/` - Movimientos
   - Y muchos más en: https://pokeapi.co/docs/v2

## 📚 Recursos Adicionales

- **Documentación oficial**: https://pokeapi.co/docs/v2
- **GraphQL endpoint**: https://beta.pokeapi.co/graphql/console/
- **GitHub de PokeAPI**: https://github.com/PokeAPI/pokeapi

## 🐛 Solución de Problemas

### Error 404 - Not Found
- Verifica que el nombre del Pokémon esté en minúsculas
- Verifica que el ID exista
- Algunos Pokémon tienen nombres con guiones (ej: "mr-mime")

### Sin respuesta
- Verifica tu conexión a internet
- PokeAPI podría estar experimentando problemas (revisa https://pokeapi.co/)

### Respuesta muy lenta
- PokeAPI es un servicio gratuito y puede tener latencia
- Considera implementar caché en tu aplicación

## ✅ Checklist de Pruebas

Usa este checklist para probar todos los endpoints:

- [ ] Listado primera página funciona
- [ ] Paginación funciona (siguiente/anterior)
- [ ] Detalles por nombre funciona
- [ ] Detalles por ID funciona
- [ ] Sprites/imágenes cargan correctamente
- [ ] Cadena de evolución simple (3 etapas)
- [ ] Cadena de evolución múltiple (Eevee)
- [ ] Descripciones en español disponibles
- [ ] Flujo completo de navegación

---

**Creado para el proyecto Pokédex React**
Repositorio: https://github.com/jordandiazdiaz/pruebapoke
