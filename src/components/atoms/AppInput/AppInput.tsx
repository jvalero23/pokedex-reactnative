import { TextInput, TextInputProps } from "react-native";

import { styles } from "./AppInput.styles";

type AppInputProps = TextInputProps;

export function AppInput(props: AppInputProps) {
  return <TextInput style={[styles.input, props.style]} {...props} />;
}
