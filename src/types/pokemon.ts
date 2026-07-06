export type PokemonListItem = {
  name: string;
  url: string;
};

export type PokemonListResult = {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
};

export type PokemonType = {
  type: {
    name: string;
  };
};

export type PokemonStat = {
  base_stat: number;
  stat: {
    name: string;
  };
};

export type PokemonDetail = {
  id: number;
  name: string;
  types: PokemonType[];
  stats: PokemonStat[];
  sprites: {
    other?: {
      "official-artwork"?: {
        front_default?: string | null;
      };
    };
    front_default?: string | null;
  };
};

export type PokemonCardItem = {
  name: string;
  url: string;
  type?: string;
};

export type PokemonByTypeResponse = {
  pokemon: Array<{
    pokemon: PokemonListItem;
  }>;
};
