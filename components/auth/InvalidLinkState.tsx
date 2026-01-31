import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { loginStyles as styles } from "../../styles/login.styles";

interface InvalidLinkStateProps {
  onRetry: () => void;
}

export function InvalidLinkState({ onRetry }: InvalidLinkStateProps) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <Ionicons name="alert-circle-outline" size={60} color="red" />
      <Text style={[styles.title, { marginTop: 20, textAlign: "center" }]}>
        Bağlantı Geçersiz
      </Text>

      <TouchableOpacity
        style={[styles.loginButton, { marginTop: 20, width: "100%" }]}
        onPress={onRetry}
      >
        <Text style={styles.loginButtonText}>
          Tekrar Dene (Giriş&apos;e Dön)
        </Text>
      </TouchableOpacity>
    </View>
  );
}
