import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Toast from "react-native-toast-message";
import { Colors } from "../../constants/colors";

interface PasswordChangeFormProps {
  onPasswordUpdate: (password: string) => Promise<void>;
  isUpdating: boolean;
}

export const PasswordChangeForm = ({
  onPasswordUpdate,
  isUpdating,
}: PasswordChangeFormProps) => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleUpdate = async () => {
    if (!newPassword.trim() || !confirmPassword.trim()) {
      Toast.show({
        type: "error",
        text1: "Hata",
        text2: "Lütfen tüm alanları doldurun.",
      });
      return;
    }

    if (newPassword.length < 6) {
      Toast.show({
        type: "error",
        text1: "Hata",
        text2: "Şifre en az 6 karakter olmalıdır.",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      Toast.show({
        type: "error",
        text1: "Hata",
        text2: "Şifreler eşleşmiyor.",
      });
      return;
    }

    try {
      await onPasswordUpdate(newPassword);
      Toast.show({
        type: "success",
        text1: "Başarılı",
        text2: "Şifreniz başarıyla güncellendi.",
      });
      setNewPassword("");
      setConfirmPassword("");
    } catch (e: any) {
      Toast.show({
        type: "error",
        text1: "Hata",
        text2: e.message || "Şifre güncellenemedi.",
      });
    }
  };

  return (
    <View style={{ marginBottom: 24 }}>
      <View style={{ height: 1, backgroundColor: "#eee", marginBottom: 20 }} />
      <Text
        style={{
          fontSize: 18,
          fontWeight: "bold",
          color: Colors.text,
          marginBottom: 16,
        }}
      >
        Şifre Değiştir
      </Text>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "#fff",
          borderWidth: 1,
          borderColor: "#eee",
          borderRadius: 12,
          paddingHorizontal: 12,
          marginBottom: 12,
          height: 50,
        }}
      >
        <Ionicons
          name="lock-closed-outline"
          size={20}
          color={Colors.secondary}
          style={{ marginRight: 12 }}
        />
        <TextInput
          value={newPassword}
          onChangeText={setNewPassword}
          placeholder="Yeni Şifre"
          secureTextEntry={!showNewPassword}
          placeholderTextColor={Colors.gray}
          style={{
            flex: 1,
            fontSize: 16,
            color: Colors.text,
          }}
        />
        <TouchableOpacity
          onPress={() => setShowNewPassword(!showNewPassword)}
          style={{ padding: 8 }}
        >
          <Ionicons
            name={showNewPassword ? "eye-outline" : "eye-off-outline"}
            size={20}
            color={Colors.secondary}
          />
        </TouchableOpacity>
      </View>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "#fff",
          borderWidth: 1,
          borderColor: "#eee",
          borderRadius: 12,
          paddingHorizontal: 12,
          marginBottom: 12,
          height: 50,
        }}
      >
        <Ionicons
          name="lock-closed-outline"
          size={20}
          color={Colors.secondary}
          style={{ marginRight: 12 }}
        />
        <TextInput
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholder="Şifre Tekrar"
          secureTextEntry={!showConfirmPassword}
          placeholderTextColor={Colors.gray}
          style={{
            flex: 1,
            fontSize: 16,
            color: Colors.text,
          }}
        />
        <TouchableOpacity
          onPress={() => setShowConfirmPassword(!showConfirmPassword)}
          style={{ padding: 8 }}
        >
          <Ionicons
            name={showConfirmPassword ? "eye-outline" : "eye-off-outline"}
            size={20}
            color={Colors.secondary}
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={handleUpdate}
        disabled={isUpdating}
        style={{
          backgroundColor: Colors.secondary,
          padding: 16,
          borderRadius: 12,
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {isUpdating && (
          <ActivityIndicator
            color="#fff"
            size="small"
            style={{ marginRight: 10 }}
          />
        )}
        <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 16 }}>
          {isUpdating ? "Güncelleniyor..." : "Şifreyi Güncelle"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
