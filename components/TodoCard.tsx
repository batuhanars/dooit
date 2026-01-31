import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { Colors } from "../constants/colors";
import { TodoCardProps } from "../libs/types";
import { todoCardStyles as styles } from "../styles/todo-card.styles";

export function TodoCard({ todo, onToggleItem, onDelete }: TodoCardProps) {
  const router = useRouter();

  const handleDelete = (e: any) => {
    e.stopPropagation();
    if (onDelete) {
      onDelete(todo.id);
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() =>
        router.push({
          pathname: "/todo-detail/[id]",
          params: { id: todo.id },
        } as any)
      }
      style={[styles.card, { backgroundColor: todo.backgroundColor }]}
    >
      <View style={styles.headerContainer}>
        <Text style={styles.cardTitle}>{todo.title}</Text>
        {onDelete && (
          <TouchableOpacity
            onPress={handleDelete}
            style={styles.deleteButton}
            activeOpacity={0.7}
          >
            <Ionicons name="close" size={20} color={Colors.textSecondary} />
          </TouchableOpacity>
        )}
      </View>

      {todo.items && todo.items.length > 0 && (
        <View style={styles.itemsContainer}>
          {todo.items.map((item) => (
            <View key={item.id} style={styles.todoItem}>
              <TouchableOpacity
                activeOpacity={0.6}
                onPress={() => onToggleItem && onToggleItem(todo.id, item.id)}
                style={[
                  styles.checkboxBox,
                  item.completed && styles.checkboxActive,
                ]}
              >
                {item.completed && (
                  <Ionicons name="checkmark" size={14} color="white" />
                )}
              </TouchableOpacity>
              <Text
                style={[
                  styles.itemText,
                  item.completed && styles.itemTextCompleted,
                ]}
              >
                {item.text}
              </Text>
            </View>
          ))}
        </View>
      )}

      <View style={styles.footer}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{todo.label.toUpperCase()}</Text>
        </View>

        <View style={styles.dateContainer}>
          <Ionicons
            name={todo.dueDate ? "alarm-outline" : "calendar-outline"}
            size={16}
            color={todo.dueDate ? Colors.primary : "#888"}
          />
          <Text
            style={[
              styles.dateText,
              todo.dueDate && { color: Colors.primary, fontWeight: "bold" },
            ]}
          >
            {todo.dueDate
              ? new Date(todo.dueDate).toLocaleDateString("tr-TR", {
                  day: "numeric",
                  month: "short",
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : todo.date}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
