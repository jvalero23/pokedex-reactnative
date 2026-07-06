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
  headerContainer: {
    gap: 6,
  },
  listLikeTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: colors.textPrimary,
  },
  sectionContainer: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    padding: 14,
    gap: 14,
  },
  fieldContainer: {
    gap: 8,
  },
  dateInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "#FFFFFF",
  },
  datePickerContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    overflow: "hidden",
    alignSelf: "flex-start",
  },
  errorText: {
    color: colors.pokedexRed,
  },
  optionRowWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  optionRow: {
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap",
  },
  trainerCard: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    padding: 18,
    gap: 8,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.textPrimary,
    marginBottom: 4,
  },
  cardText: {
    color: colors.textPrimary,
  },
  capitalizeText: {
    textTransform: "capitalize",
  },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  saveButtonWrap: {
    marginTop: 8,
    alignSelf: "stretch",
  },
});
