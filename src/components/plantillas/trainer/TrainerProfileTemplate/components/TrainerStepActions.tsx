import { View } from "react-native";

import { AppButton } from "../../../../atoms";
import { styles } from "../TrainerProfileTemplate.styles";

type TrainerStepActionsProps = {
  step: number;
  onPrevStep: () => void;
  onNextStep: () => void;
};

export function TrainerStepActions({
  step,
  onPrevStep,
  onNextStep,
}: TrainerStepActionsProps) {
  return (
    <View style={styles.actionsRow}>
      {step > 0 ? (
        <AppButton label="Atrás" variant="secondary" onPress={onPrevStep} />
      ) : null}

      {step < 2 ? <AppButton label="Siguiente" onPress={onNextStep} /> : null}
    </View>
  );
}
