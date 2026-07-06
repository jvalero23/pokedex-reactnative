import { Text, View } from "react-native";

import { styles } from "./AppEmptyState.styles";

type AppEmptyStateProps = {
  title: string;
  description: string;
};

export function AppEmptyState({ title, description }: AppEmptyStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}
