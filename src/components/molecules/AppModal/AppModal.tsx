import { Modal, Text, View } from "react-native";

import { AppButton } from "../../atoms";
import { styles } from "./AppModal.styles";

type AppModalProps = {
  visible: boolean;
  title: string;
  description: string;
  buttonLabel?: string;
  onClose: () => void;
};

export function AppModal({
  visible,
  title,
  description,
  buttonLabel = "Cerrar",
  onClose,
}: AppModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
          <AppButton label={buttonLabel} onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}
