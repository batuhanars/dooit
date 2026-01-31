import { TodoFooter } from "@/components/TodoFooter";
import { TodoItemRow } from "@/components/TodoItemRow";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Toast from "react-native-toast-message";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../constants/colors";
import { useTodoStore } from "../store/todo-store";
import { Label } from "../libs/types";
import { createTodoStyles as styles } from "../styles/create-todo.styles";

const getRandomCardColor = () => {
  const cardColors = [
    Colors.cardYellow,
    Colors.cardGreen,
    Colors.cardPurple,
    Colors.cardPink,
  ];
  return cardColors[Math.floor(Math.random() * cardColors.length)];
};

export default function CreateTodoScreen() {
  const router = useRouter();
  const { addTodo, isLoading } = useTodoStore();
  const [isPinned, setIsPinned] = useState(false);
  const [title, setTitle] = useState("");
  const [activeLabel, setActiveLabel] = useState<Label>("Kişisel");

  // Date Picker State
  const [dueDate, setDueDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dateMode, setDateMode] = useState<"date" | "time">("date");

  const onChangeDate = (event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || dueDate;
    if (Platform.OS === "android") {
      setShowDatePicker(false);
    }

    if (currentDate) {
      setDueDate(currentDate);
      if (dateMode === "date" && Platform.OS === "android") {
        // Android: Tarihten sonra saati sor
        setDateMode("time");
        // Küçük bir gecikme ile saati aç
        setTimeout(() => setShowDatePicker(true), 100);
      }
    }
  };

  const showDatepicker = () => {
    setDateMode("date");
    setShowDatePicker(true);
  };

  const [items, setItems] = useState<
    { id: string; text: string; completed: boolean }[]
  >([]);

  const addLocalItem = () => {
    setItems([
      ...items,
      {
        id: Math.random().toString(36).substring(7),
        text: "",
        completed: false,
      },
    ]);
  };

  const updateLocalItemText = (id: string, text: string) => {
    setItems(items.map((item) => (item.id === id ? { ...item, text } : item)));
  };

  const toggleLocalItem = (id: string) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  };

  const deleteLocalItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const handleSave = async () => {
    if (!title.trim()) {
      Toast.show({
        type: "info",
        text1: "Başlık Gerekli",
        text2: "Lütfen bir başlık girin.",
      });
      return;
    }

    try {
      await addTodo({
        title: title.trim(),
        label: activeLabel,
        isPinned,
        dueDate: dueDate ? dueDate.toISOString() : null,
        backgroundColor: getRandomCardColor(),
        items: items.filter((i) => i.text.trim() !== ""),
      });

      Toast.show({
        type: "success",
        text1: "Başarılı",
        text2: "Todo listesi oluşturuldu!",
      });

      router.back();
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Hata",
        text2: "Todo eklenirken bir hata oluştu.",
      });
      console.error("Save todo error:", error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          disabled={isLoading}
        >
          <Ionicons name="arrow-back" size={28} color="black" />
        </TouchableOpacity>

        <View style={{ flexDirection: "row", gap: 10 }}>
          <TouchableOpacity
            style={[
              styles.pinButton,
              dueDate ? { backgroundColor: Colors.primary } : {},
            ]}
            onPress={showDatepicker}
            disabled={isLoading}
          >
            <Ionicons
              name="alarm-outline"
              size={18}
              color={dueDate ? "white" : "black"}
            />
            {dueDate && (
              <Text
                style={[
                  styles.pinButtonText,
                  { color: "white", marginLeft: 4 },
                ]}
              >
                {dueDate.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.pinButton, isPinned && styles.pinButtonActive]}
            onPress={() => setIsPinned(!isPinned)}
            disabled={isLoading}
          >
            <MaterialCommunityIcons
              name="pin"
              size={18}
              color={isPinned ? "white" : "black"}
            />
            <Text
              style={[
                styles.pinButtonText,
                isPinned && styles.pinButtonTextActive,
              ]}
            >
              {isPinned ? "Sabitlendi" : "Sabitle"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {showDatePicker && (
        <DateTimePicker
          testID="dateTimePicker"
          value={dueDate || new Date()}
          mode={dateMode}
          is24Hour={true}
          onChange={onChangeDate}
          minimumDate={new Date()}
        />
      )}

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Title Input */}
          <TextInput
            style={styles.titleInput}
            placeholder="Başlık"
            placeholderTextColor="#888"
            value={title}
            onChangeText={setTitle}
            autoFocus
            editable={!isLoading}
          />

          {/* To-do List Section */}
          {items.map((item) => (
            <TodoItemRow
              key={item.id}
              item={item}
              onToggle={(itemId) => toggleLocalItem(itemId)}
              onUpdateText={updateLocalItemText}
              onDelete={deleteLocalItem}
              isLoading={isLoading}
            />
          ))}

          <TodoFooter
            onAddItem={addLocalItem}
            activeLabel={activeLabel}
            onLabelSelect={setActiveLabel}
            onSave={handleSave}
            isLoading={isLoading}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
