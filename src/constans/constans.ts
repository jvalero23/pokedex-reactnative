export const POKEAPI_BASE_URL = "https://pokeapi.co/api/v2";
export const OFFICIAL_ARTWORK_BASE_URL =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork";

export const POKEAPI_ENDPOINTS = {
  pokemon: "pokemon",
  type: "type",
} as const;

export const POKEAPI_ERROR_MESSAGES = {
  pokemonList: "No se pudo obtener el listado de Pokemon.",
  pokemonDetail: "No se pudo obtener el detalle del Pokemon.",
  pokemonNameFilter: "Error al filtrar por nombre.",
  pokemonTypeFilter: "Error al filtrar por tipo.",
  network: "No hay conexión con la API de Pokemon.",
} as const;

export const QUERY_KEYS = {
  pokemonList: "pokemon-list",
  pokemonDetail: "pokemon-detail",
  pokemonByType: "pokemon-by-type",
} as const;
