import { Image, ScrollView, Text, View } from "react-native";

import { PokemonDetail } from "../../../../types";
import { AppCard } from "../../../atoms";
import { AppEmptyState, AppLoadingState } from "../../../molecules";
import { styles } from "./PokemonDetailsTemplate.styles";

type PokemonDetailsTemplateProps = {
  pokemon?: PokemonDetail;
  isLoading: boolean;
  isError: boolean;
};

export function PokemonDetailsTemplate({
  pokemon,
  isLoading,
  isError,
}: PokemonDetailsTemplateProps) {
  if (isLoading) {
    return <AppLoadingState />;
  }

  if (isError || !pokemon) {
    return (
      <View style={styles.errorStateWrap}>
        <AppEmptyState
          title="Ups"
          description="No se pudo cargar el detalle del Pokemon."
        />
      </View>
    );
  }

  const officialArtwork =
    pokemon.sprites.other?.["official-artwork"]?.front_default ??
    pokemon.sprites.front_default ??
    undefined;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <AppCard style={styles.imagePanel}>
        <Image
          source={{ uri: officialArtwork }}
          style={styles.image}
          resizeMode="contain"
        />
        <Text style={styles.pokemonName}>{pokemon.name}</Text>
        <Text style={styles.pokemonTypes}>
          {pokemon.types.map((item) => item.type.name).join(" / ")}
        </Text>
      </AppCard>

      <AppCard style={styles.statsPanel}>
        <Text style={styles.statsTitle}>Estadisticas base</Text>
        {pokemon.stats.map((statItem) => {
          const maxStat = 180;
          const ratio = Math.min(statItem.base_stat / maxStat, 1);
          return (
            <View key={statItem.stat.name} style={styles.statRow}>
              <Text style={styles.statLabel}>
                {statItem.stat.name.replace("-", " ")}: {statItem.base_stat}
              </Text>
              <View style={styles.barTrack}>
                <View style={[styles.barFill, { width: `${ratio * 100}%` }]} />
              </View>
            </View>
          );
        })}
      </AppCard>
    </ScrollView>
  );
}
