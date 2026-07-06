import { Control, FieldErrors } from "react-hook-form";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { TrainerFormValues } from "../../../../types/trainer";
import { AppModal } from "../../../molecules/AppModal";
import { StepBulletIndicator } from "../../../molecules/StepBulletIndicator";
import { TrainerStepActions } from "./components/TrainerStepActions";
import {
    TrainerProfileStepOne,
    TrainerProfileStepThree,
    TrainerProfileStepTwo,
} from "./steps";
import { styles } from "./TrainerProfileTemplate.styles";

type TrainerProfileTemplateProps = {
  control: Control<TrainerFormValues>;
  errors: FieldErrors<TrainerFormValues>;
  step: number;
  age: number;
  showDatePicker: boolean;
  showSavedModal: boolean;
  summaryValues: TrainerFormValues;
  onNextStep: () => void;
  onPrevStep: () => void;
  onSubmitSave: () => void;
  onSetShowDatePicker: (value: boolean) => void;
  onCloseSavedModal: () => void;
};

export function TrainerProfileTemplate({
  control,
  errors,
  step,
  age,
  showDatePicker,
  showSavedModal,
  summaryValues,
  onNextStep,
  onPrevStep,
  onSubmitSave,
  onSetShowDatePicker,
  onCloseSavedModal,
}: TrainerProfileTemplateProps) {
  const steps = ["Datos", "Preferencias", "Resumen"];

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerContainer}>
          <Text style={styles.listLikeTitle}>Tarjeta de Entrenador</Text>
          <StepBulletIndicator currentStep={step} steps={steps} />
        </View>

        {step === 0 ? (
          <TrainerProfileStepOne
            control={control}
            errors={errors}
            age={age}
            showDatePicker={showDatePicker}
            onSetShowDatePicker={onSetShowDatePicker}
          />
        ) : null}

        {step === 1 ? (
          <TrainerProfileStepTwo control={control} errors={errors} />
        ) : null}

        {step === 2 ? (
          <TrainerProfileStepThree
            summaryValues={summaryValues}
            onSubmitSave={onSubmitSave}
          />
        ) : null}

        <TrainerStepActions
          step={step}
          onPrevStep={onPrevStep}
          onNextStep={onNextStep}
        />

        <AppModal
          visible={showSavedModal}
          title="Registro realizado"
          description="Tu tarjeta de entrenador se guardó correctamente."
          buttonLabel="Cerrar"
          onClose={onCloseSavedModal}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
