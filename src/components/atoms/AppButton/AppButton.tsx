import { Pressable, Text } from "react-native";

import { styles } from "./AppButton.styles";

type AppButtonProps = {
  label: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "accent";
  size?: "normal" | "small";
};

export function AppButton({
  label,
  onPress,
  variant = "primary",
  size = "normal",
}: AppButtonProps) {
  return (
    <Pressable
      style={[
        styles.base,
        size === "small" && styles.small,
        variant === "primary" && styles.primary,
        variant === "secondary" && styles.secondary,
        variant === "accent" && styles.accent,
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.textBase,
          variant === "primary" && styles.textPrimary,
          variant === "secondary" && styles.textSecondary,
          variant === "accent" && styles.textAccent,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}
