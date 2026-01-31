import { useRouter, useFocusEffect } from "expo-router";
import React, { useState, useCallback } from "react";
import {
  FlatList,
  StatusBar,
  View,
  Text,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { EmptyState } from "../components/ui/EmptyState";
import { FAB } from "../components/ui/FAB";
import { Header } from "../components/Header";
import { SearchBar } from "../components/SearchBar";
import { TabToggle } from "../components/TabToggle";
import { TodoCard } from "../components/TodoCard";
import { useTodoStore } from "../store/todo-store";

import Toast from "react-native-toast-message";
import { homeStyles as styles } from "../styles/home.styles";
import { useDebounce } from "../hooks/useDebounce";

import { CategoryFilter, FilterType } from "../components/CategoryFilter";

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState<"all" | "pinned">("all");
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { todos, toggleItem, deleteTodo, fetchTodos, isLoading, error } =
    useTodoStore();

  const router = useRouter();

  // Debounce search query to improve filtering performance
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  // Supabase'den todos'u getir (ekran açıldığında)
  useFocusEffect(
    useCallback(() => {
      fetchTodos();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  );

  const filteredData = todos.filter((todo) => {
    // 1. Search Filter
    if (isSearching && debouncedSearchQuery) {
      if (
        !todo.title.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
      ) {
        return false;
      }
    }

    // 2. Tab Filter (Pinned vs All)
    if (activeTab === "pinned" && !todo.isPinned) return false;

    // 3. Category Filter
    if (activeFilter !== "all" && todo.label !== activeFilter) return false;

    return true;
  });

  const handleToggleItem = async (todoId: string, itemId: string) => {
    try {
      await toggleItem(todoId, itemId);
    } catch (error) {
      console.error("Failed to toggle item:", error);
    }
  };

  const handleDeleteTodo = async (todoId: string) => {
    try {
      await deleteTodo(todoId);
      Toast.show({
        type: "success",
        text1: "Başarılı",
        text2: "Liste silindi.",
      });
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Hata",
        text2: "Silme işlemi sırasında bir hata oluştu.",
      });
      console.error("Failed to delete todo:", error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header & Search Logic */}
      {isSearching ? (
        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onCancel={() => {
            setIsSearching(false);
            setSearchQuery("");
            fetchTodos(); // Reset list to all
          }}
        />
      ) : (
        <>
          <Header
            onSearchPress={() => setIsSearching(true)}
            onProfilePress={() => router.push("/profile")}
          />
          <View style={{ marginBottom: 10 }}>
            <CategoryFilter
              activeFilter={activeFilter}
              onSelectFilter={setActiveFilter}
            />
          </View>
          <TabToggle activeTab={activeTab} onTabChange={setActiveTab} />
        </>
      )}

      {/* Error Display */}
      {error && (
        <View
          style={{
            backgroundColor: "#ffebee",
            paddingHorizontal: 16,
            paddingVertical: 8,
          }}
        >
          <Text style={{ color: "#c62828" }}>❌ {error}</Text>
        </View>
      )}

      {/* Content */}
      <View style={styles.content}>
        {isLoading && filteredData.length === 0 ? (
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <ActivityIndicator size="large" color="#000" />
            <Text style={{ marginTop: 10 }}>Yükleniyor...</Text>
          </View>
        ) : filteredData.length > 0 ? (
          <FlatList
            data={filteredData}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TodoCard
                todo={item}
                onToggleItem={handleToggleItem}
                onDelete={handleDeleteTodo}
              />
            )}
            contentContainerStyle={{
              paddingHorizontal: 20,
              paddingTop: 10,
              paddingBottom: 100,
            }}
            showsVerticalScrollIndicator={false}
            style={{ width: "100%" }}
          />
        ) : (
          <EmptyState
            imageSource={
              activeTab === "all"
                ? require("../assets/images/workspace.svg")
                : require("../assets/images/pinned.svg")
            }
            message={
              activeTab === "all"
                ? "İlk listeni oluştur..."
                : "Henüz sabitlenmiş liste yok..."
            }
            onPress={() => router.push("/create-todo")}
          />
        )}
      </View>

      {/* Floating Action Button - Only show when items exist */}
      {filteredData.length > 0 && (
        <FAB onPress={() => router.push("/create-todo")} />
      )}
    </SafeAreaView>
  );
}
