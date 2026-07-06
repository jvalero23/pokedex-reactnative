import axios, { AxiosError } from "axios";

import {
    OFFICIAL_ARTWORK_BASE_URL,
    POKEAPI_BASE_URL,
    POKEAPI_ENDPOINTS,
    POKEAPI_ERROR_MESSAGES,
} from "../constans/constans";
import {
    PokemonByTypeResponse,
    PokemonCardItem,
    PokemonDetail,
    PokemonListResult,
} from "../types/pokemon";

const pokemonApi = axios.create({
  baseURL: POKEAPI_BASE_URL,
  timeout: 10000,
});

const mapApiError = (error: unknown, fallbackMessage: string): Error => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError;
    if (!axiosError.response) {
      return new Error(POKEAPI_ERROR_MESSAGES.network);
    }
  }

  return new Error(fallbackMessage);
};

const parseOffsetFromNext = (nextUrl: string | null): number | undefined => {
  if (!nextUrl) {
    return undefined;
  }

  const url = new URL(nextUrl);
  const offset = url.searchParams.get("offset");

  return offset ? Number(offset) : undefined;
};

export const getPokemonImageFromUrl = (url: string): string => {
  const parts = url.split("/").filter(Boolean);
  const id = parts[parts.length - 1];

  return `${OFFICIAL_ARTWORK_BASE_URL}/${id}.png`;
};

export const fetchPokemonPage = async ({
  pageParam = 0,
  limit = 20,
}: {
  pageParam?: number;
  limit?: number;
}) => {
  try {
    const response = await pokemonApi.get<PokemonListResult>(
      `/${POKEAPI_ENDPOINTS.pokemon}`,
      {
        params: {
          offset: pageParam,
          limit,
        },
      },
    );

    return {
      ...response.data,
      nextOffset: parseOffsetFromNext(response.data.next),
    };
  } catch (error) {
    throw mapApiError(error, POKEAPI_ERROR_MESSAGES.pokemonList);
  }
};

export const fetchPokemonDetail = async (
  pokemonName: string,
): Promise<PokemonDetail> => {
  try {
    const response = await pokemonApi.get<PokemonDetail>(
      `/${POKEAPI_ENDPOINTS.pokemon}/${pokemonName.toLowerCase()}`,
    );

    return response.data;
  } catch (error) {
    throw mapApiError(error, POKEAPI_ERROR_MESSAGES.pokemonDetail);
  }
};

export const fetchPokemonByType = async (
  pokemonType: string,
): Promise<PokemonCardItem[]> => {
  try {
    const response = await pokemonApi.get<PokemonByTypeResponse>(
      `/${POKEAPI_ENDPOINTS.type}/${pokemonType.toLowerCase()}`,
    );

    return response.data.pokemon.map((entry) => ({
      name: entry.pokemon.name,
      url: entry.pokemon.url,
      type: pokemonType.toLowerCase(),
    }));
  } catch (error) {
    throw mapApiError(error, POKEAPI_ERROR_MESSAGES.pokemonTypeFilter);
  }
};
