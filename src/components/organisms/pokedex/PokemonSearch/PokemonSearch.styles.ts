import { StyleSheet } from "react-native";

import { colors } from "../../../../theme/colors";

export const styles = StyleSheet.create({
  container: {
    gap: 12,
    padding: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.textPrimary,
  },
  typeRow: {
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap",
  },
});
