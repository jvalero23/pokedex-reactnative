import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { TrainerProfile } from "../types/trainer";

type TrainerStore = {
  trainer: TrainerProfile | null;
  saveTrainer: (profile: TrainerProfile) => void;
};

export const useTrainerStore = create<TrainerStore>()(
  persist(
    (set) => ({
      trainer: null,
      saveTrainer: (profile) => set({ trainer: profile }),
    }),
    {
      name: "trainer-profile-storage",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
