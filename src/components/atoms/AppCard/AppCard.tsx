import { ReactNode } from "react";
import { StyleProp, View, ViewStyle } from "react-native";

import { styles } from "./AppCard.styles";

type AppCardProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function AppCard({ children, style }: AppCardProps) {
  return <View style={[styles.card, style]}>{children}</View>;
}
