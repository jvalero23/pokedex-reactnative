import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { TamaguiProvider } from "tamagui";

import RootNavigator from "./src/navigation/RootNavigator";
import tamaguiConfig from "./tamagui.config";

export default function App() {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            retry: 1,
            staleTime: 60_000,
            gcTime: 5 * 60_000,
          },
        },
      }),
  );

  return (
    <TamaguiProvider config={tamaguiConfig} defaultTheme="pokedexLight">
      <QueryClientProvider client={queryClient}>
        <StatusBar style="light" />
        <RootNavigator />
      </QueryClientProvider>
    </TamaguiProvider>
  );
}
