import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity } from "react-native";
import { newListButtonStyles as styles } from "../styles/new-list-button.styles";

type NewListButtonProps = {
  onPress: () => void;
};

export function NewListButton({ onPress }: NewListButtonProps) {
  return (
    <TouchableOpacity style={styles.newListButton} onPress={onPress}>
      <Ionicons name="add" size={24} color="white" style={{ marginRight: 8 }} />
      <Text style={styles.newListButtonText}>New List</Text>
    </TouchableOpacity>
  );
}
