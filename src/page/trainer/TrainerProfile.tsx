import { yupResolver } from "@hookform/resolvers/yup";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";

import { TrainerProfileTemplate } from "../../components/plantillas";
import { trainerSchema } from "../../schemas/trainer";
import { useTrainerStore } from "../../store/trainer-store";
import {
  INITIAL_TRAINER_FORM_VALUES,
  TrainerFormValues,
} from "../../types/trainer";
import { calculateAge } from "../../utils";

const stepFields: Array<Array<keyof TrainerFormValues>> = [
  ["fullName", "email", "birthDate"],
  ["ubigeo", "favoriteType"],
  [],
];

export default function TrainerProfile() {
  const saveTrainer = useTrainerStore((state) => state.saveTrainer);
  const [step, setStep] = useState(0);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showSavedModal, setShowSavedModal] = useState(false);

  const {
    control,
    formState: { errors },
    trigger,
    getValues,
    handleSubmit,
    reset,
    watch,
  } = useForm<TrainerFormValues>({
    resolver: yupResolver(trainerSchema),
    mode: "onChange",
    defaultValues: INITIAL_TRAINER_FORM_VALUES,
  });

  const watchedValues = watch();

  const age = useMemo(
    () => calculateAge(watchedValues.birthDate),
    [watchedValues.birthDate],
  );

  const nextStep = async () => {
    const fieldsToValidate = stepFields[step];
    if (!fieldsToValidate.length) {
      return;
    }

    const isValid = await trigger(fieldsToValidate);

    if (isValid) {
      setStep((prev) => Math.min(prev + 1, 2));
    }
  };

  const prevStep = () => {
    setStep((prev) => Math.max(prev - 1, 0));
  };

  const onSave = (values: TrainerFormValues) => {
    const trainerProfile = {
      fullName: values.fullName,
      email: values.email,
      birthDate: values.birthDate.toISOString(),
      age: calculateAge(values.birthDate),
      ubigeo: values.ubigeo,
      favoriteType: values.favoriteType,
    };

    saveTrainer(trainerProfile);
    console.log(
      "Trainer guardado en Zustand:",
      useTrainerStore.getState().trainer,
    );

    reset(INITIAL_TRAINER_FORM_VALUES);
    setStep(0);
    setShowDatePicker(false);
    setShowSavedModal(true);
  };

  const summaryValues = getValues();

  return (
    <TrainerProfileTemplate
      control={control}
      errors={errors}
      step={step}
      age={age}
      showDatePicker={showDatePicker}
      showSavedModal={showSavedModal}
      summaryValues={summaryValues}
      onNextStep={nextStep}
      onPrevStep={prevStep}
      onSubmitSave={handleSubmit(onSave)}
      onSetShowDatePicker={setShowDatePicker}
      onCloseSavedModal={() => setShowSavedModal(false)}
    />
  );
}
