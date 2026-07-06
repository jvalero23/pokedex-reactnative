import { ActivityIndicator, Text, View } from "react-native";

import { colors } from "../../../theme/colors";
import { styles } from "./AppLoadingState.styles";

type AppLoadingStateProps = {
  label?: string;
};

export function AppLoadingState({ label }: AppLoadingStateProps) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.pokedexRed} />
      {label ? <Text>{label}</Text> : null}
    </View>
  );
}
