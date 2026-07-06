import { View } from "react-native";

import { PokemonCardItem } from "../../../../types";
import { Loader } from "../../../molecules";
import { PokemonLista } from "../../../organisms/pokedex/PokemonLista";
import { PokemonSearch } from "../../../organisms/pokedex/PokemonSearch";
import { styles } from "./PokemonListTemplate.styles";

type PokemonListTemplateProps = {
  listData: PokemonCardItem[];
  nameFilter: string;
  typeFilter: string;
  isLoading: boolean;
  isRefreshing: boolean;
  isEmpty: boolean;
  isFetchingNextPage: boolean;
  onChangeNameFilter: (value: string) => void;
  onSelectType: (value: string) => void;
  onPressPokemon: (item: PokemonCardItem) => void;
  onRefresh: () => void;
  onEndReached: () => void;
};

export function PokemonListTemplate({
  listData,
  nameFilter,
  typeFilter,
  isLoading,
  isRefreshing,
  isEmpty,
  isFetchingNextPage,
  onChangeNameFilter,
  onSelectType,
  onPressPokemon,
  onRefresh,
  onEndReached,
}: PokemonListTemplateProps) {
  return (
    <View style={styles.screen}>
      <PokemonSearch
        nameFilter={nameFilter}
        typeFilter={typeFilter}
        onChangeNameFilter={onChangeNameFilter}
        onSelectType={onSelectType}
      />

      {isLoading && !isRefreshing ? (
        <Loader label="Cargando Pokemon..." />
      ) : (
        <PokemonLista
          listData={listData}
          isEmpty={isEmpty}
          isRefreshing={isRefreshing}
          isFetchingNextPage={isFetchingNextPage}
          typeFilter={typeFilter}
          nameFilter={nameFilter}
          onPressPokemon={onPressPokemon}
          onRefresh={onRefresh}
          onEndReached={onEndReached}
        />
      )}
    </View>
  );
}
