import { StyleSheet } from "react-native";

import { colors } from "../../../theme/colors";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.surface,
    gap: 20,
  },
  label: {
    color: colors.textPrimary,
    fontWeight: "700",
    fontSize: 18,
  },
  pokeball: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 5,
    borderColor: "#101010",
    overflow: "hidden",
    position: "relative",
  },
  topHalf: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "50%",
    backgroundColor: colors.pokedexRed,
  },
  middleBand: {
    position: "absolute",
    top: "47%",
    left: 0,
    right: 0,
    height: 8,
    backgroundColor: "#101010",
    zIndex: 2,
  },
  bottomHalf: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "50%",
    backgroundColor: "#FFFFFF",
  },
  centerCircle: {
    position: "absolute",
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 5,
    borderColor: "#101010",
    backgroundColor: "#FFFFFF",
    top: "50%",
    left: "50%",
    marginLeft: -14,
    marginTop: -14,
    zIndex: 3,
  },
});
