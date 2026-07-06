import { StyleSheet } from "react-native";

import { colors } from "../../../../theme/colors";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  content: {
    padding: 16,
    gap: 16,
  },
  imagePanel: {
    borderRadius: 20,
    alignItems: "center",
    padding: 16,
    gap: 6,
  },
  image: {
    width: "100%",
    height: 250,
  },
  statsPanel: {
    borderRadius: 20,
    padding: 16,
    gap: 12,
  },
  pokemonName: {
    fontSize: 28,
    fontWeight: "900",
    textTransform: "capitalize",
    color: colors.textPrimary,
  },
  pokemonTypes: {
    fontSize: 14,
    color: colors.textSecondary,
    textTransform: "capitalize",
  },
  statsTitle: {
    fontWeight: "800",
    fontSize: 20,
    color: colors.textPrimary,
  },
  statRow: {
    gap: 4,
  },
  statLabel: {
    textTransform: "capitalize",
    color: colors.textPrimary,
    fontWeight: "700",
  },
  barTrack: {
    width: "100%",
    height: 10,
    backgroundColor: "#EFEFEF",
    borderRadius: 999,
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    backgroundColor: colors.pokedexBlue,
    borderRadius: 999,
  },
  errorStateWrap: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
