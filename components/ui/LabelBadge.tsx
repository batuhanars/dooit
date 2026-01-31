import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { Colors } from "../../constants/colors";

type LabelBadgeProps = {
  label: string;
  isActive: boolean;
  onPress: () => void;
};

export function LabelBadge({ label, isActive, onPress }: LabelBadgeProps) {
  return (
    <TouchableOpacity
      style={[styles.labelBadge, isActive && styles.labelBadgeActive]}
      onPress={onPress}
    >
      <Text
        style={[styles.labelBadgeText, isActive && styles.labelBadgeTextActive]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  labelBadge: {
    backgroundColor: Colors.secondary,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  labelBadgeActive: {
    backgroundColor: Colors.primary,
  },
  labelBadgeText: {
    color: Colors.textInverted,
    fontSize: 14,
    fontWeight: "600",
  },
  labelBadgeTextActive: {
    color: Colors.textInverted,
  },
});
