import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

import { Colors } from "../constants/colors";
import { useAuthStore } from "../store/auth-store";
import { ProfileHeader } from "../components/profile/ProfileHeader";
import { ProfileForm } from "../components/profile/ProfileForm";
import { PasswordChangeForm } from "../components/profile/PasswordChangeForm";
import { LogoutButton } from "../components/profile/LogoutButton";

export default function ProfileScreen() {
  const router = useRouter();
  const { user, updateProfile, uploadAvatar, logout, updatePassword } =
    useAuthStore();

  const [fullName, setFullName] = useState(user?.fullName || "");
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [avatarUri, setAvatarUri] = useState(user?.avatarUrl || null); // Keep local state for immediate feedback
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  const uploadImage = async (uri: string) => {
    setIsUploading(true);
    const publicUrl = await uploadAvatar(uri);
    setIsUploading(false);

    if (publicUrl) {
      setAvatarUri(publicUrl);
      // Update profile immediately with new avatar
      // We pass undefined for fullName to avoid overwriting it if it changed but not saved
      // Actually updateProfile takes fullName as first arg.
      // We should pass current fullName state.
      await updateProfile(fullName, publicUrl);
      Toast.show({ type: "success", text1: "Profil Resmi Güncellendi" });
    } else {
      Toast.show({ type: "error", text1: "Hata", text2: "Resim yüklenemedi." });
    }
  };

  const handleSave = async () => {
    if (!fullName.trim()) return;
    setIsSaving(true);
    try {
      // Keep existing avatar if not changed
      await updateProfile(fullName, avatarUri || undefined);
      Toast.show({ type: "success", text1: "Profil Güncellendi" });
    } catch {
      Toast.show({
        type: "error",
        text1: "Güncellenemedi",
        text2: "Bir hata oluştu.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = async () => {
    Alert.alert(
      "Çıkış Yap",
      "Hesabınızdan çıkış yapmak istediğinize emin misiniz?",
      [
        { text: "Vazgeç", style: "cancel" },
        {
          text: "Çıkış Yap",
          style: "destructive",
          onPress: async () => {
            await logout();
            router.replace("/auth/login" as any);
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={{ flexDirection: "row", alignItems: "center", padding: 16 }}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={{ marginRight: 16 }}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={{ fontSize: 20, fontWeight: "bold", color: Colors.text }}>
          Profilim
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <ProfileHeader
          avatarUrl={avatarUri}
          userEmail={user?.email}
          isUploading={isUploading}
          onAvatarUpload={uploadImage}
        />

        <ProfileForm
          fullName={fullName}
          onFullNameChange={setFullName}
          onSave={handleSave}
          isSaving={isSaving}
        />

        <PasswordChangeForm
          onPasswordUpdate={async (password) => {
            setIsUpdatingPassword(true);
            try {
              await updatePassword(password);
            } finally {
              setIsUpdatingPassword(false);
            }
          }}
          isUpdating={isUpdatingPassword}
        />

        <LogoutButton onLogout={handleLogout} />
      </ScrollView>
    </SafeAreaView>
  );
}
