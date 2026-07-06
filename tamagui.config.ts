import { defaultConfig as tamaguiBaseConfig } from "@tamagui/config/v4";
import { createTamagui } from "tamagui";

const config = createTamagui({
  ...tamaguiBaseConfig,
  themes: {
    ...tamaguiBaseConfig.themes,
    pokedexLight: {
      ...tamaguiBaseConfig.themes.light,
      background: "#F7F7F7",
      color: "#1A1A1A",
      primary: "#DC0A2D",
      secondary: "#2A75BB",
    },
  },
  defaultTheme: "pokedexLight",
});

export type AppTamaguiConfig = typeof config;

export default config;
