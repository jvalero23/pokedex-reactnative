import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useQuery } from "@tanstack/react-query";

import { fetchPokemonDetail } from "../../api";
import { PokemonDetailsTemplate } from "../../components/plantillas";
import { QUERY_KEYS } from "../../constans";
import { PokedexStackParamList } from "../../types";

type Props = NativeStackScreenProps<PokedexStackParamList, "PokemonDetails">;

export default function PokemonDetails({ route }: Props) {
  const { pokemonName } = route.params;

  const detailQuery = useQuery({
    queryKey: [QUERY_KEYS.pokemonDetail, pokemonName],
    queryFn: () => fetchPokemonDetail(pokemonName),
  });

  return (
    <PokemonDetailsTemplate
      pokemon={detailQuery.data}
      isLoading={detailQuery.isLoading}
      isError={detailQuery.isError}
    />
  );
}
