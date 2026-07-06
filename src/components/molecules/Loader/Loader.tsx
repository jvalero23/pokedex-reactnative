import { useEffect, useRef } from "react";
import { Animated, Easing, Text, View } from "react-native";

import { styles } from "./Loader.styles";

type LoaderProps = {
  label?: string;
};

export function Loader({ label = "Cargando Pokemon..." }: LoaderProps) {
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 1400,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );

    loop.start();

    return () => {
      loop.stop();
    };
  }, [rotateAnim]);

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[styles.pokeball, { transform: [{ rotate: spin }] }]}
      >
        <Animated.View style={styles.topHalf} />
        <Animated.View style={styles.middleBand} />
        <Animated.View style={styles.bottomHalf} />
        <Animated.View style={styles.centerCircle} />
      </Animated.View>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}
