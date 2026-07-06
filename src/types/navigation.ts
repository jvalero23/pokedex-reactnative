export type PokedexStackParamList = {
  PokemonList: undefined;
  PokemonDetails: {
    pokemonName: string;
    pokemonUrl?: string;
  };
};

export type RootTabParamList = {
  PokedexTab: undefined;
  TrainerTab: undefined;
};
