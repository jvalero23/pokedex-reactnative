import { StyleSheet } from "react-native";

import { colors } from "../../../../theme/colors";

export const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 12,
    paddingBottom: 24,
    gap: 10,
  },
  emptyListContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "100%",
  },
  cardContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  cardTextContainer: {
    flex: 1,
    gap: 2,
  },
  cardTitle: {
    textTransform: "capitalize",
    color: colors.textPrimary,
    fontWeight: "800",
    fontSize: 18,
  },
  cardType: {
    fontSize: 12,
    color: colors.textSecondary,
    textTransform: "capitalize",
  },
  cardImage: {
    width: 72,
    height: 72,
  },
});
