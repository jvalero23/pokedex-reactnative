import { Pressable, Text } from "react-native";

import { styles } from "./AppChip.styles";

type AppChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
  capitalize?: boolean;
};

export function AppChip({
  label,
  selected,
  onPress,
  capitalize = false,
}: AppChipProps) {
  return (
    <Pressable
      style={[styles.chip, selected && styles.chipActive]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.text,
          selected && styles.textActive,
          capitalize && styles.capitalize,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}
