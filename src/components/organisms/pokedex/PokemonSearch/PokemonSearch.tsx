import { Text, View } from "react-native";

import { AppChip, AppInput } from "../../../atoms";
import { styles } from "./PokemonSearch.styles";

type PokemonSearchProps = {
  nameFilter: string;
  typeFilter: string;
  onChangeNameFilter: (value: string) => void;
  onSelectType: (value: string) => void;
};

const TYPE_OPTIONS = [
  { label: "Todos", value: "" },
  { label: "Fuego", value: "fire" },
  { label: "Agua", value: "water" },
  { label: "Planta", value: "grass" },
];

export function PokemonSearch({
  nameFilter,
  typeFilter,
  onChangeNameFilter,
  onSelectType,
}: PokemonSearchProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista Pokemon</Text>

      <AppInput
        value={nameFilter}
        onChangeText={onChangeNameFilter}
        placeholder="Buscar por nombre"
        autoCapitalize="none"
      />

      <View style={styles.typeRow}>
        {TYPE_OPTIONS.map((typeOption) => {
          const isSelected = typeFilter === typeOption.value;
          return (
            <AppChip
              key={typeOption.value || "all"}
              label={typeOption.label}
              selected={isSelected}
              onPress={() => onSelectType(typeOption.value)}
            />
          );
        })}
      </View>
    </View>
  );
}
