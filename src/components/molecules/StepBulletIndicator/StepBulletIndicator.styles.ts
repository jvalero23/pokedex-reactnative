import { StyleSheet } from "react-native";

import { colors } from "../../../theme/colors";

export const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    marginTop: 4,
  },
  item: {
    flex: 1,
    alignItems: "center",
    gap: 6,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    backgroundColor: colors.border,
  },
  dotActive: {
    width: 12,
    height: 12,
    backgroundColor: colors.pokedexRed,
  },
  dotDone: {
    backgroundColor: colors.pokedexBlue,
  },
  text: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: "600",
  },
  textActive: {
    color: colors.textPrimary,
  },
});
