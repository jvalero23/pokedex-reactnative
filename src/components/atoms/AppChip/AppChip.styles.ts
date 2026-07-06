import { StyleSheet } from "react-native";

import { colors } from "../../../theme/colors";

export const styles = StyleSheet.create({
  chip: {
    borderWidth: 1,
    borderColor: colors.pokedexRed,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 7,
    backgroundColor: "#FFFFFF",
  },
  chipActive: {
    backgroundColor: colors.pokedexRed,
  },
  text: {
    color: colors.pokedexRed,
    fontWeight: "700",
  },
  textActive: {
    color: "#FFFFFF",
  },
  capitalize: {
    textTransform: "capitalize",
  },
});
