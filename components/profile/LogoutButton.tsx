import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface LogoutButtonProps {
  onLogout: () => void;
}

export const LogoutButton = ({ onLogout }: LogoutButtonProps) => {
  return (
    <View style={{ marginTop: 20, marginBottom: 40 }}>
      <View style={{ height: 1, backgroundColor: "#eee", marginBottom: 20 }} />
      <Text
        style={{
          fontSize: 18,
          fontWeight: "bold",
          color: "red",
          marginBottom: 16,
        }}
      >
        Tehlikeli Bölge
      </Text>

      <TouchableOpacity
        onPress={onLogout}
        style={{
          backgroundColor: "#fee2e2", // Light red background
          padding: 16,
          borderRadius: 12,
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          borderWidth: 1,
          borderColor: "#fca5a5",
        }}
      >
        <Ionicons
          name="log-out-outline"
          size={24}
          color="#dc2626"
          style={{ marginRight: 8 }}
        />
        <Text style={{ color: "#dc2626", fontWeight: "bold", fontSize: 16 }}>
          Çıkış Yap
        </Text>
      </TouchableOpacity>
    </View>
  );
};
