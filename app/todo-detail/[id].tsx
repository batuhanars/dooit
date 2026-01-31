import { TodoFooter } from "@/components/TodoFooter";
import { TodoItemRow } from "@/components/TodoItemRow";
import Toast from "react-native-toast-message";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTodoStore } from "../../store/todo-store";
import { Label } from "../../libs/types";
import { generateUUID } from "../../libs/utils";
import { todoDetailStyles as styles } from "../../styles/todo-detail.styles";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Colors } from "../../constants/colors";

export default function TodoDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const {
    todos,
    toggleItem,
    togglePin,
    updateTodoTitle,
    updateTodoLabel,
    updateTodoDate,
    addItems,
    updateItemText,
    deleteItem,
    isLoading,
  } = useTodoStore();
  const todo = todos.find((item) => item.id === id);

  // Başlık, maddeler, sabitleme, etiket ve tarih için yerel state
  const [localTitle, setLocalTitle] = useState(todo?.title || "");
  const [localItems, setLocalItems] = useState(todo?.items || []);
  const [localPin, setLocalPin] = useState(todo?.isPinned || false);
  const [localLabel, setLocalLabel] = useState<Label>(todo?.label || "Kişisel");
  const [localDate, setLocalDate] = useState<Date | null>(
    todo?.dueDate ? new Date(todo.dueDate) : null,
  );

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dateMode, setDateMode] = useState<"date" | "time">("date");

  // Todo ID değiştiğinde (yeni sayfa yüklemesi) yerel state'i senkronize et
  useEffect(() => {
    if (todo) {
      setLocalTitle(todo.title);
      setLocalItems(todo.items || []);
      setLocalPin(todo.isPinned);
      setLocalLabel(todo.label);
      setLocalDate(todo.dueDate ? new Date(todo.dueDate) : null);
    }
  }, [todo]);

  const onChangeDate = (event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || localDate;
    if (Platform.OS === "android") {
      setShowDatePicker(false);
    }

    if (currentDate) {
      setLocalDate(currentDate);
      if (dateMode === "date" && Platform.OS === "android") {
        setDateMode("time");
        setTimeout(() => setShowDatePicker(true), 100);
      }
    }
  };

  const showDatepicker = () => {
    setDateMode("date");
    setShowDatePicker(true);
  };

  const handleSave = async () => {
    try {
      let hasChanges = false;

      // 1. Update Title
      if (localTitle !== todo?.title) {
        await updateTodoTitle(id as string, localTitle);
        hasChanges = true;
      }

      // 2. Update Pin
      if (localPin !== todo?.isPinned) {
        await togglePin(id as string);
        hasChanges = true;
      }

      // 3. Update Label
      if (localLabel !== todo?.label) {
        await updateTodoLabel(id as string, localLabel);
        hasChanges = true;
      }

      // 4. Update Date
      const todoDateStr = todo?.dueDate
        ? new Date(todo.dueDate).toISOString()
        : null;
      const localDateStr = localDate ? localDate.toISOString() : null;

      if (todoDateStr !== localDateStr) {
        await updateTodoDate(id as string, localDateStr);
        hasChanges = true;
      }

      // 5. Silinenleri Yönet (Todo'da olup yerelde olmayanlar)
      if (todo?.items) {
        const itemsToDelete = todo.items.filter(
          (originalItem) => !localItems.find((li) => li.id === originalItem.id),
        );

        if (itemsToDelete.length > 0) {
          await Promise.all(
            itemsToDelete.map((item) => deleteItem(id as string, item.id)),
          );
          hasChanges = true;
        }
      }

      // 3. Güncellemeleri Yönet (Metin veya Tamamlanma durumu)
      // Yeni maddeleri filtrele (orijinal todo.items içinde olmayanlar)
      const existingItems = localItems.filter((li) =>
        todo?.items?.find((ti) => ti.id === li.id),
      );

      const updatePromises = existingItems.map(async (lItem) => {
        const original = todo?.items?.find((i) => i.id === lItem.id);
        if (original) {
          let itemChanged = false;
          if (original.text !== lItem.text) {
            await updateItemText(id as string, lItem.id, lItem.text);
            itemChanged = true;
          }
          if (original.completed !== lItem.completed) {
            await toggleItem(id as string, lItem.id);
            itemChanged = true;
          }
          if (itemChanged) hasChanges = true;
        }
      });

      await Promise.all(updatePromises);

      // 5. Yeni Maddeleri Yönet
      const newItems = localItems.filter(
        (li) =>
          !todo?.items?.find((ti) => ti.id === li.id) &&
          li.text.trim().length > 0,
      );

      if (newItems.length > 0) {
        const itemsToSend = newItems.map((i) => ({ id: i.id, title: i.text }));
        await addItems(id as string, itemsToSend);
        hasChanges = true;
      }

      // Force refresh logic... (kept as comment in original)

      if (hasChanges) {
        Toast.show({
          type: "success",
          text1: "Başarılı",
          text2: "Değişiklikler kaydedildi.",
        });
      } else {
        // Optional: Inform user no changes were made
        // Toast.show({
        //   type: "info",
        //   text1: "Bilgi",
        //   text2: "Değişiklik yapılmadı.",
        // });
      }
    } catch (error) {
      console.error("Save error:", error);
      Alert.alert("Hata", "Kaydetme sırasında bir hata oluştu.");
    }
  };

  const handleToggleItem = useCallback((todoId: string, itemId: string) => {
    setLocalItems((prev) =>
      prev.map((i) =>
        i.id === itemId ? { ...i, completed: !i.completed } : i,
      ),
    );
  }, []);

  const handleTogglePin = useCallback(() => {
    setLocalPin((prev) => !prev);
  }, []);

  const handleAddItem = useCallback(() => {
    const newItem = {
      id: generateUUID(),
      text: "",
      completed: false,
    };
    setLocalItems((prev) => [...prev, newItem]);
  }, []);

  // Birleştirme (Merge) Effect'i
  useEffect(() => {
    if (!todo?.items) return;

    setLocalItems((prev) => {
      // Metin koruması için mevcut yerel maddelerin haritasını çıkar
      const localMap = new Map(prev.map((i) => [i.id, i]));

      // Store'dan gelen yeni maddeleri eşle
      return (
        todo.items?.map((storeItem) => {
          const localItem = localMap.get(storeItem.id);
          if (localItem) {
            return {
              ...storeItem,
              text: localItem.text,
              completed: localItem.completed,
            };
          }
          // Yeni madde (örn. addItem'dan gelen)
          return storeItem;
        }) || []
      );
    });
  }, [todo?.items]);

  const handleUpdateItemText = useCallback((itemId: string, text: string) => {
    setLocalItems((prev) =>
      prev.map((i) => (i.id === itemId ? { ...i, text } : i)),
    );
  }, []);

  const handleDeleteItem = useCallback((itemId: string) => {
    setLocalItems((prev) => prev.filter((i) => i.id !== itemId));
  }, []);

  const handleUpdateLabel = useCallback((label: Label) => {
    setLocalLabel(label);
  }, []);

  if (!todo) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Liste bulunamadı</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          disabled={isLoading}
        >
          <Ionicons name="arrow-back" size={28} color="black" />
        </TouchableOpacity>

        <View style={{ flexDirection: "row", gap: 8 }}>
          <TouchableOpacity
            style={[
              styles.pinButton,
              localDate ? { backgroundColor: Colors.primary } : {},
            ]}
            onPress={showDatepicker}
            disabled={isLoading}
          >
            <Ionicons
              name="alarm-outline"
              size={18}
              color={localDate ? "white" : "black"}
            />
            {localDate && (
              <Text
                style={[
                  styles.pinButtonText,
                  { color: "white", marginLeft: 4 },
                ]}
              >
                {localDate.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.pinButton, localPin && styles.pinButtonActive]}
            onPress={handleTogglePin}
            disabled={isLoading}
          >
            <MaterialCommunityIcons
              name="pin"
              size={18}
              color={localPin ? "white" : "black"}
            />
            <Text
              style={[
                styles.pinButtonText,
                localPin && styles.pinButtonTextActive,
              ]}
            >
              {localPin ? "Sabitlendi" : "Sabitle"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {showDatePicker && (
        <DateTimePicker
          testID="dateTimePicker"
          value={localDate || new Date()}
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
          style={{ flex: 1 }}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <TextInput
            style={styles.title}
            value={localTitle}
            onChangeText={setLocalTitle}
            multiline
          />

          {/* Todo List Items */}
          <View style={styles.todoList}>
            {localItems.map((item) => (
              <TodoItemRow
                key={item.id}
                item={item}
                todoId={todo.id}
                onToggle={(itemId, tId) => handleToggleItem(tId!, itemId)}
                onUpdateText={handleUpdateItemText}
                onDelete={handleDeleteItem}
                isLoading={isLoading}
              />
            ))}
          </View>

          <TodoFooter
            onAddItem={handleAddItem}
            activeLabel={localLabel}
            onLabelSelect={handleUpdateLabel}
            saveButtonText="Listeyi Güncelle"
            onSave={handleSave}
            isLoading={isLoading}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
