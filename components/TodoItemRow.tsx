import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { TextInput, TouchableOpacity, View } from "react-native";
import { TodoItem } from "../libs/types";
import { todoDetailStyles as styles } from "../styles/todo-detail.styles";
import { Colors } from "../constants/colors";

type TodoItemRowProps = {
  item: TodoItem;
  todoId?: string;
  onToggle: (itemId: string, todoId?: string) => void;
  onUpdateText: (itemId: string, text: string) => void;
  onDelete: (itemId: string) => void;
  isLoading: boolean;
};

export const TodoItemRow = ({
  item,
  todoId,
  onToggle,
  onUpdateText,
  onDelete,
  isLoading,
}: TodoItemRowProps) => {
  // Pure controlled component

  return (
    <View style={styles.todoItem}>
      <TouchableOpacity
        onPress={() => onToggle(item.id, todoId)}
        style={[styles.checkbox, item.completed && styles.checkboxActive]}
        disabled={isLoading}
      >
        {item.completed && (
          <Ionicons name="checkmark" size={16} color="white" />
        )}
      </TouchableOpacity>
      <TextInput
        style={[
          styles.itemText,
          item.completed && styles.itemTextCompleted,
          { flex: 1 },
        ]}
        value={item.text}
        onChangeText={(text) => onUpdateText(item.id, text)}
        placeholder="Yapılacak..."
        placeholderTextColor={Colors.textSecondary}
        editable={!isLoading}
        // Multiline support if needed, usually single line for items is better but flexibility is good
      />
      <TouchableOpacity
        onPress={() => onDelete(item.id)}
        disabled={isLoading}
        style={{ padding: 8 }}
      >
        <Ionicons name="trash-outline" size={20} color="#ff4444" />
      </TouchableOpacity>
    </View>
  );
};
