jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock"),
);

import { useTrainerStore } from "./trainer-store";

describe("useTrainerStore", () => {
  beforeEach(() => {
    useTrainerStore.setState({ trainer: null });
  });

  it("has null trainer by default", () => {
    expect(useTrainerStore.getState().trainer).toBeNull();
  });

  it("saves trainer profile with saveTrainer", () => {
    const profile = {
      fullName: "Brock",
      email: "brock@pokemon.com",
      birthDate: "2000-01-01T00:00:00.000Z",
      age: 25,
      ubigeo: "Miraflores" as const,
      favoriteType: "planta" as const,
    };

    useTrainerStore.getState().saveTrainer(profile);

    expect(useTrainerStore.getState().trainer).toEqual(profile);
  });
});
