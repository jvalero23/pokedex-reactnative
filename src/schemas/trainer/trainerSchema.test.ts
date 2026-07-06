import { trainerSchema } from "./trainerSchema";

describe("trainerSchema", () => {
  it("accepts a valid trainer payload", async () => {
    const now = new Date();
    const validPayload = {
      fullName: "Ash Ketchum",
      email: "ash@pokemon.com",
      birthDate: new Date(
        now.getFullYear() - 20,
        now.getMonth(),
        now.getDate(),
      ),
      ubigeo: "Ate",
      favoriteType: "fuego",
    };

    await expect(trainerSchema.validate(validPayload)).resolves.toBeTruthy();
  });

  it("fails when email is invalid", async () => {
    const now = new Date();
    const invalidPayload = {
      fullName: "Ash Ketchum",
      email: "ash-at-pokemon.com",
      birthDate: new Date(
        now.getFullYear() - 20,
        now.getMonth(),
        now.getDate(),
      ),
      ubigeo: "Ate",
      favoriteType: "fuego",
    };

    await expect(trainerSchema.validate(invalidPayload)).rejects.toThrow(
      "Correo inválido",
    );
  });

  it("fails when age is under 11", async () => {
    const now = new Date();
    const invalidPayload = {
      fullName: "Misty",
      email: "misty@pokemon.com",
      birthDate: new Date(
        now.getFullYear() - 10,
        now.getMonth(),
        now.getDate(),
      ),
      ubigeo: "Breña",
      favoriteType: "agua",
    };

    await expect(trainerSchema.validate(invalidPayload)).rejects.toThrow(
      "Debes tener más de 10 años",
    );
  });
});
