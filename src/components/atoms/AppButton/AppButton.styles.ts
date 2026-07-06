import { StyleSheet } from "react-native";

import { colors } from "../../../theme/colors";

export const styles = StyleSheet.create({
  base: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    minWidth: 110,
  },
  small: {
    minWidth: 0,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
  },
  primary: {
    backgroundColor: colors.pokedexRed,
  },
  secondary: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: "#FFFFFF",
  },
  accent: {
    backgroundColor: colors.pokedexBlue,
  },
  textBase: {
    fontWeight: "700",
  },
  textPrimary: {
    color: "#FFFFFF",
  },
  textSecondary: {
    color: colors.textPrimary,
  },
  textAccent: {
    color: "#FFFFFF",
  },
});
