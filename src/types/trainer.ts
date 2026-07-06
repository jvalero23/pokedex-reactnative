export type TrainerUbigeo = "Ate" | "Breña" | "Miraflores" | "Kanto" | "Johto";
export type FavoritePokemonType = "fuego" | "agua" | "planta";

export type TrainerFormValues = {
  fullName: string;
  email: string;
  birthDate: Date;
  ubigeo: TrainerUbigeo;
  favoriteType: FavoritePokemonType;
};

export type TrainerProfile = {
  fullName: string;
  email: string;
  birthDate: string;
  age: number;
  ubigeo: TrainerUbigeo;
  favoriteType: FavoritePokemonType;
};

export const UBIGEO_OPTIONS: TrainerUbigeo[] = [
  "Ate",
  "Breña",
  "Miraflores",
  "Kanto",
  "Johto",
];

export const FAVORITE_TYPE_OPTIONS: FavoritePokemonType[] = [
  "fuego",
  "agua",
  "planta",
];

export const INITIAL_TRAINER_FORM_VALUES: TrainerFormValues = {
  fullName: "",
  email: "",
  birthDate: new Date(2010, 0, 1),
  ubigeo: "Ate",
  favoriteType: "fuego",
};
