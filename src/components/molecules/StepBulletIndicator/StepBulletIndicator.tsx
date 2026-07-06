import { Text, View } from "react-native";

import { styles } from "./StepBulletIndicator.styles";

type StepBulletIndicatorProps = {
  currentStep: number;
  steps: string[];
};

export function StepBulletIndicator({
  currentStep,
  steps,
}: StepBulletIndicatorProps) {
  return (
    <View style={styles.row}>
      {steps.map((stepLabel, index) => {
        const isDone = index < currentStep;
        const isActive = index === currentStep;

        return (
          <View key={stepLabel} style={styles.item}>
            <View
              style={[
                styles.dot,
                isDone && styles.dotDone,
                isActive && styles.dotActive,
              ]}
            />
            <Text
              style={[styles.text, (isDone || isActive) && styles.textActive]}
            >
              {stepLabel}
            </Text>
          </View>
        );
      })}
    </View>
  );
}
