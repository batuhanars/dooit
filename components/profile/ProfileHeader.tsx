import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import React from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Colors } from "../../constants/colors";

interface ProfileHeaderProps {
  avatarUrl: string | null;
  userEmail?: string;
  isUploading: boolean;
  onAvatarUpload: (uri: string) => void;
}

export const ProfileHeader = ({
  avatarUrl,
  userEmail,
  isUploading,
  onAvatarUpload,
}: ProfileHeaderProps) => {
  const handlePickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      Alert.alert(
        "İzin Gerekli",
        "Fotoğraf seçebilmek için galeri izni vermelisiniz.",
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      onAvatarUpload(uri);
    }
  };

  return (
    <View style={{ alignItems: "center", marginBottom: 30 }}>
      <TouchableOpacity
        onPress={handlePickImage}
        style={{ position: "relative" }}
      >
        <View
          style={{
            width: 100,
            height: 100,
            borderRadius: 50,
            backgroundColor: "#e1e1e1",
            justifyContent: "center",
            alignItems: "center",
            overflow: "hidden",
            borderWidth: 2,
            borderColor: Colors.primary,
          }}
        >
          {avatarUrl ? (
            <Image
              source={{ uri: avatarUrl }}
              style={{ width: "100%", height: "100%" }}
            />
          ) : (
            <Text style={{ fontSize: 32, color: Colors.secondary }}>
              {userEmail?.charAt(0).toUpperCase()}
            </Text>
          )}
          {isUploading && (
            <View
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: "rgba(0,0,0,0.3)",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <ActivityIndicator color="#fff" />
            </View>
          )}
        </View>
        <View
          style={{
            position: "absolute",
            bottom: 0,
            right: 0,
            backgroundColor: Colors.primary,
            width: 30,
            height: 30,
            borderRadius: 15,
            justifyContent: "center",
            alignItems: "center",
            borderWidth: 2,
            borderColor: "#fff",
          }}
        >
          <Ionicons name="camera" size={16} color="#fff" />
        </View>
      </TouchableOpacity>
      <Text style={{ marginTop: 10, color: Colors.gray, fontSize: 13 }}>
        {userEmail}
      </Text>
    </View>
  );
};
