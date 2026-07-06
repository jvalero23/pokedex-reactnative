import { Text, View } from "react-native";

import { TrainerFormValues } from "../../../../../types/trainer";
import { calculateAge } from "../../../../../utils";
import { AppButton } from "../../../../atoms";
import { styles } from "../TrainerProfileTemplate.styles";

type TrainerProfileStepThreeProps = {
  summaryValues: TrainerFormValues;
  onSubmitSave: () => void;
};

export function TrainerProfileStepThree({
  summaryValues,
  onSubmitSave,
}: TrainerProfileStepThreeProps) {
  return (
    <View style={styles.trainerCard}>
      <Text style={styles.cardTitle}>Tarjeta de entrenador Pokemon</Text>
      <Text style={styles.cardText}>Nombre: {summaryValues.fullName}</Text>
      <Text style={styles.cardText}>Email: {summaryValues.email}</Text>
      <Text style={styles.cardText}>
        Edad: {calculateAge(summaryValues.birthDate)}
      </Text>
      <Text style={styles.cardText}>UBIGEO: {summaryValues.ubigeo}</Text>
      <Text style={[styles.cardText, styles.capitalizeText]}>
        Tipo favorito: {summaryValues.favoriteType}
      </Text>

      <View style={styles.saveButtonWrap}>
        <AppButton label="Guardar" variant="primary" onPress={onSubmitSave} />
      </View>
    </View>
  );
}
