import {
    ActivityIndicator,
    FlatList,
    Image,
    Pressable,
    RefreshControl,
    Text,
    View,
} from "react-native";

import { getPokemonImageFromUrl } from "../../../../api";
import { colors } from "../../../../theme/colors";
import { PokemonCardItem } from "../../../../types";
import { AppCard } from "../../../atoms";
import { AppEmptyState } from "../../../molecules";
import { styles } from "./PokemonLista.styles";

type PokemonListaProps = {
  listData: PokemonCardItem[];
  isEmpty: boolean;
  isRefreshing: boolean;
  isFetchingNextPage: boolean;
  typeFilter: string;
  nameFilter: string;
  onPressPokemon: (item: PokemonCardItem) => void;
  onRefresh: () => void;
  onEndReached: () => void;
};

export function PokemonLista({
  listData,
  isEmpty,
  isRefreshing,
  isFetchingNextPage,
  typeFilter,
  nameFilter,
  onPressPokemon,
  onRefresh,
  onEndReached,
}: PokemonListaProps) {
  const renderCard = ({ item }: { item: PokemonCardItem }) => {
    return (
      <Pressable style={styles.card} onPress={() => onPressPokemon(item)}>
        <AppCard style={styles.cardContainer}>
          <Image
            source={{ uri: getPokemonImageFromUrl(item.url) }}
            style={styles.cardImage}
            resizeMode="contain"
          />
          <View style={styles.cardTextContainer}>
            <Text style={styles.cardTitle}>{item.name}</Text>
            {item.type ? (
              <Text style={styles.cardType}>Tipo: {item.type}</Text>
            ) : null}
          </View>
        </AppCard>
      </Pressable>
    );
  };

  return (
    <FlatList
      data={listData}
      keyExtractor={(item) => item.url}
      renderItem={renderCard}
      contentContainerStyle={[
        styles.listContent,
        isEmpty && styles.emptyListContent,
      ]}
      onEndReachedThreshold={0.2}
      onEndReached={onEndReached}
      refreshControl={
        <RefreshControl
          refreshing={isRefreshing}
          onRefresh={onRefresh}
          tintColor={colors.pokedexRed}
        />
      }
      ListEmptyComponent={
        <AppEmptyState
          title="Sin datos"
          description="Desliza hacia abajo para volver a consultar la POKEAPI."
        />
      }
      ListFooterComponent={
        !typeFilter && !nameFilter.trim() && isFetchingNextPage ? (
          <ActivityIndicator size="small" color={colors.pokedexRed} />
        ) : null
      }
    />
  );
}
