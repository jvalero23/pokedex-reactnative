import { calculateAge } from "./trainer";

describe("calculateAge", () => {
  it("returns expected age for a valid past date", () => {
    const now = new Date();
    const birthDate = new Date(
      now.getFullYear() - 20,
      now.getMonth(),
      now.getDate(),
    );

    expect(calculateAge(birthDate)).toBe(20);
  });

  it("decreases age by one when birthday has not happened this year", () => {
    const now = new Date();
    const birthDate = new Date(
      now.getFullYear() - 20,
      now.getMonth(),
      now.getDate() + 1,
    );

    expect(calculateAge(birthDate)).toBe(19);
  });
});
