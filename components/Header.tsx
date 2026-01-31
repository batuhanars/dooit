import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { TouchableOpacity, View } from "react-native";
import { headerStyles as styles } from "../styles/header.styles";
import { DooitLogo } from "./ui/DooitLogo";

type HeaderProps = {
  onSearchPress: () => void;
  onProfilePress: () => void;
};

export function Header({ onSearchPress, onProfilePress }: HeaderProps) {
  return (
    <View style={styles.header}>
      <DooitLogo size="small" color="black" />
      <View style={{ flexDirection: "row", gap: 8 }}>
        <TouchableOpacity onPress={onSearchPress} style={styles.searchButton}>
          <Ionicons name="search-outline" size={24} color="black" />
        </TouchableOpacity>
        <TouchableOpacity onPress={onProfilePress} style={styles.searchButton}>
          <Ionicons name="person-circle-outline" size={24} color="black" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
