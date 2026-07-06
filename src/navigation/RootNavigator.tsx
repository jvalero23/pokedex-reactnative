import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";

import { fetchPokemonPage } from "../api";
import { Loader } from "../components/molecules";
import { QUERY_KEYS } from "../constans";
import PokemonDetails from "../page/pokedex/PokemonDetails";
import PokemonList from "../page/pokedex/PokemonList";
import TrainerProfile from "../page/trainer/TrainerProfile";
import { colors } from "../theme/colors";
import { PokedexStackParamList, RootTabParamList } from "../types";

type PokemonPageResponse = Awaited<ReturnType<typeof fetchPokemonPage>>;

const PokedexStack = createNativeStackNavigator<PokedexStackParamList>();
const Tabs = createBottomTabNavigator<RootTabParamList>();

function PokedexStackNavigator() {
  return (
    <PokedexStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.pokedexRed },
        headerTintColor: "#FFFFFF",
        contentStyle: { backgroundColor: colors.surface },
      }}
    >
      <PokedexStack.Screen
        name="PokemonList"
        component={PokemonList}
        options={{ title: "Pokedex" }}
      />
      <PokedexStack.Screen
        name="PokemonDetails"
        component={PokemonDetails}
        options={{ title: "Detalle" }}
      />
    </PokedexStack.Navigator>
  );
}

function TabsNavigator() {
  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: colors.pokedexYellow,
        tabBarInactiveTintColor: "#FFF5",
        tabBarStyle: {
          backgroundColor: colors.pokedexRed,
          borderTopWidth: 0,
          height: 64,
        },
        tabBarIcon: ({ color, size }) => {
          if (route.name === "PokedexTab") {
            return <Ionicons name="flash" size={size} color={color} />;
          }

          return <Ionicons name="card" size={size} color={color} />;
        },
      })}
    >
      <Tabs.Screen name="PokedexTab" component={PokedexStackNavigator} />
      <Tabs.Screen name="TrainerTab" component={TrainerProfile} />
    </Tabs.Navigator>
  );
}

export default function RootNavigator() {
  const queryClient = useQueryClient();
  const [isBootstrapped, setIsBootstrapped] = useState(false);

  useEffect(() => {
    let mounted = true;

    const bootstrap = async () => {
      try {
        await queryClient.prefetchInfiniteQuery({
          queryKey: [QUERY_KEYS.pokemonList],
          initialPageParam: 0,
          queryFn: ({ pageParam }) => fetchPokemonPage({ pageParam }),
          getNextPageParam: (lastPage: PokemonPageResponse) =>
            lastPage.nextOffset,
        });
      } catch {
      } finally {
        if (mounted) {
          setIsBootstrapped(true);
        }
      }
    };

    bootstrap();

    return () => {
      mounted = false;
    };
  }, [queryClient]);

  if (!isBootstrapped) {
    return <Loader label="Cargando Pokedex..." />;
  }

  return (
    <NavigationContainer>
      <TabsNavigator />
    </NavigationContainer>
  );
}
