import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { searchBarStyles as styles } from "../styles/search-bar.styles";

type SearchBarProps = {
  searchQuery: string;
  setSearchQuery: (text: string) => void;
  onCancel: () => void;
};

export function SearchBar({
  searchQuery,
  setSearchQuery,
  onCancel,
}: SearchBarProps) {
  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <Ionicons name="search" size={20} color="#888" />
        <TextInput
          style={styles.input}
          placeholder="Listelerinde ara"
          placeholderTextColor="#888"
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoFocus
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery("")}>
            <Ionicons name="close-circle" size={18} color="#888" />
          </TouchableOpacity>
        )}
      </View>
      <TouchableOpacity onPress={onCancel}>
        <Text style={styles.cancelButtonText}>Vazgeç</Text>
      </TouchableOpacity>
    </View>
  );
}
