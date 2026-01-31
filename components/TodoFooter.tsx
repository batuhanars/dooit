import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from "react-native";
import { Label } from "../libs/types";
import { todoFooterStyles as styles } from "../styles/todo-footer.styles";
import { LabelBadge } from "./ui/LabelBadge";

interface TodoFooterProps {
  onAddItem: () => void;
  activeLabel: Label;
  onLabelSelect: (label: Label) => void;
  onSave?: () => void;
  saveButtonText?: string;
  isLoading?: boolean;
}

export const TodoFooter: React.FC<TodoFooterProps> = ({
  onAddItem,
  activeLabel,
  onLabelSelect,
  onSave,
  saveButtonText = "Listeyi Oluştur",
  isLoading = false,
}) => {
  const labels: Label[] = ["Kişisel", "İş", "Finans", "Diğer"];

  return (
    <>
      {/* Add New Item Button */}
      <View style={styles.addItemRow}>
        <TouchableOpacity
          onPress={onAddItem}
          style={{ flexDirection: "row", alignItems: "center" }}
          disabled={isLoading}
        >
          <MaterialCommunityIcons
            name="plus-box-outline"
            size={24}
            color={isLoading ? "#EEE" : "#CCC"}
            style={styles.addItemIcon}
          />
          <Text style={[styles.addItemText, isLoading && { color: "#CCC" }]}>
            Yapılacak...
          </Text>
        </TouchableOpacity>
      </View>

      {/* Label Picker Section */}
      <View style={styles.labelSection}>
        <Text style={styles.labelHeader}>Bir etiket seç</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.labelContainer}
        >
          {labels.map((label) => (
            <LabelBadge
              key={label}
              label={label}
              isActive={activeLabel === label}
              onPress={() => onLabelSelect(label)}
            />
          ))}
        </ScrollView>
      </View>

      {/* Save Button (Optional) */}
      {onSave && (
        <TouchableOpacity
          style={[styles.saveButton, isLoading && { opacity: 0.6 }]}
          onPress={onSave}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="white" size="small" />
          ) : (
            <Text style={styles.saveButtonText}>{saveButtonText}</Text>
          )}
        </TouchableOpacity>
      )}
    </>
  );
};
