import { Control, Controller, FieldErrors } from "react-hook-form";
import { Text, View } from "react-native";

import {
    FAVORITE_TYPE_OPTIONS,
    TrainerFormValues,
    UBIGEO_OPTIONS,
} from "../../../../../types/trainer";
import { AppChip } from "../../../../atoms";
import { styles } from "../TrainerProfileTemplate.styles";

type TrainerProfileStepTwoProps = {
  control: Control<TrainerFormValues>;
  errors: FieldErrors<TrainerFormValues>;
};

export function TrainerProfileStepTwo({
  control,
  errors,
}: TrainerProfileStepTwoProps) {
  return (
    <View style={styles.sectionContainer}>
      <Controller
        control={control}
        name="ubigeo"
        render={({ field: { onChange, value } }) => (
          <View style={styles.fieldContainer}>
            <Text>Ubicación</Text>
            <View style={styles.optionRowWrap}>
              {UBIGEO_OPTIONS.map((option) => {
                const selected = value === option;
                return (
                  <AppChip
                    key={option}
                    label={option}
                    selected={selected}
                    onPress={() => onChange(option)}
                  />
                );
              })}
            </View>
            {errors.ubigeo ? (
              <Text style={styles.errorText}>{errors.ubigeo.message}</Text>
            ) : null}
          </View>
        )}
      />

      <Controller
        control={control}
        name="favoriteType"
        render={({ field: { onChange, value } }) => (
          <View style={styles.fieldContainer}>
            <Text>Tipo favorito</Text>
            <View style={styles.optionRow}>
              {FAVORITE_TYPE_OPTIONS.map((type) => {
                const selected = value === type;
                return (
                  <AppChip
                    key={type}
                    label={type}
                    selected={selected}
                    capitalize
                    onPress={() => onChange(type)}
                  />
                );
              })}
            </View>
            {errors.favoriteType ? (
              <Text style={styles.errorText}>
                {errors.favoriteType.message}
              </Text>
            ) : null}
          </View>
        )}
      />
    </View>
  );
}
