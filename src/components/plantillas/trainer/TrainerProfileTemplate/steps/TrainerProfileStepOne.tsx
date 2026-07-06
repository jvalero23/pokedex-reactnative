import DateTimePicker from "@react-native-community/datetimepicker";
import { Control, Controller, FieldErrors } from "react-hook-form";
import { Platform, Pressable, Text, View } from "react-native";

import { TrainerFormValues } from "../../../../../types/trainer";
import { AppButton, AppInput } from "../../../../atoms";
import { styles } from "../TrainerProfileTemplate.styles";

type TrainerProfileStepOneProps = {
  control: Control<TrainerFormValues>;
  errors: FieldErrors<TrainerFormValues>;
  age: number;
  showDatePicker: boolean;
  onSetShowDatePicker: (value: boolean) => void;
};

export function TrainerProfileStepOne({
  control,
  errors,
  age,
  showDatePicker,
  onSetShowDatePicker,
}: TrainerProfileStepOneProps) {
  const formatDateEs = (date: Date) => {
    return new Intl.DateTimeFormat("es-PE", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(date);
  };

  return (
    <View style={styles.sectionContainer}>
      <Controller
        control={control}
        name="fullName"
        render={({ field: { onChange, value } }) => (
          <View style={styles.fieldContainer}>
            <Text>Nombre completo</Text>
            <AppInput
              value={value}
              onChangeText={onChange}
              placeholder="Ej: Ash Ketchum"
            />
            {errors.fullName ? (
              <Text style={styles.errorText}>{errors.fullName.message}</Text>
            ) : null}
          </View>
        )}
      />

      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value } }) => (
          <View style={styles.fieldContainer}>
            <Text>Correo</Text>
            <AppInput
              value={value}
              onChangeText={onChange}
              autoCapitalize="none"
              keyboardType="email-address"
              placeholder="correo@pokemon.com"
            />
            {errors.email ? (
              <Text style={styles.errorText}>{errors.email.message}</Text>
            ) : null}
          </View>
        )}
      />

      <Controller
        control={control}
        name="birthDate"
        render={({ field: { onChange, value } }) => (
          <View style={styles.fieldContainer}>
            <Text>Fecha de nacimiento</Text>
            <Pressable
              style={styles.dateInput}
              onPress={() => onSetShowDatePicker(true)}
            >
              <Text>{formatDateEs(value)}</Text>
            </Pressable>
            <Text>Edad calculada: {age}</Text>
            {errors.birthDate ? (
              <Text style={styles.errorText}>{errors.birthDate.message}</Text>
            ) : null}

            {showDatePicker ? (
              <View style={styles.datePickerContainer}>
                <DateTimePicker
                  mode="date"
                  value={value}
                  maximumDate={new Date()}
                  display={Platform.OS === "ios" ? "spinner" : "default"}
                  themeVariant="light"
                  locale="es-PE"
                  onChange={(_, selectedDate) => {
                    if (Platform.OS !== "ios") {
                      onSetShowDatePicker(false);
                    }

                    if (selectedDate) {
                      onChange(selectedDate);
                    }
                  }}
                />
              </View>
            ) : null}
            {Platform.OS === "ios" && showDatePicker ? (
              <AppButton
                label="Listo"
                onPress={() => onSetShowDatePicker(false)}
                size="small"
              />
            ) : null}
          </View>
        )}
      />
    </View>
  );
}
