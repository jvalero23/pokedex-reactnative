import * as yup from "yup";

import {
    FAVORITE_TYPE_OPTIONS,
    TrainerFormValues,
    UBIGEO_OPTIONS,
} from "../../types/trainer";
import { calculateAge } from "../../utils";

export const trainerSchema = yup.object({
  fullName: yup
    .string()
    .required("Ingresa tu nombre completo")
    .min(3, "Mínimo 3 caracteres"),
  email: yup.string().required("Ingresa tu correo").email("Correo inválido"),
  birthDate: yup
    .date()
    .typeError("Selecciona fecha de nacimiento")
    .required("Selecciona fecha de nacimiento")
    .test("age", "Debes tener más de 10 años", (value) => {
      if (!value) {
        return false;
      }

      return calculateAge(value) > 10;
    }),
  ubigeo: yup
    .mixed<TrainerFormValues["ubigeo"]>()
    .oneOf(UBIGEO_OPTIONS, "Selecciona una ubicación válida")
    .required("Selecciona una ubicación válida"),
  favoriteType: yup
    .mixed<TrainerFormValues["favoriteType"]>()
    .oneOf(FAVORITE_TYPE_OPTIONS, "Selecciona un tipo válido")
    .required("Selecciona un tipo válido"),
});
