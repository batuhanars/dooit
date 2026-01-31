import React from "react";
import {
  ActivityIndicator,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Colors } from "../../constants/colors";

interface ProfileFormProps {
  fullName: string;
  onFullNameChange: (text: string) => void;
  onSave: () => void;
  isSaving: boolean;
}

export const ProfileForm = ({
  fullName,
  onFullNameChange,
  onSave,
  isSaving,
}: ProfileFormProps) => {
  return (
    <View>
      {/* Edit Name */}
      <View style={{ marginBottom: 20 }}>
        <Text
          style={{
            color: Colors.secondary,
            marginBottom: 8,
            fontWeight: "500",
          }}
        >
          Ad Soyad
        </Text>
        <TextInput
          value={fullName}
          onChangeText={onFullNameChange}
          placeholder="Adınız Soyadınız"
          style={{
            backgroundColor: "#fff",
            padding: 14,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: "#eee",
            fontSize: 16,
            color: Colors.text,
          }}
        />
      </View>

      {/* Action Buttons */}
      <TouchableOpacity
        onPress={onSave}
        disabled={isSaving}
        style={{
          backgroundColor: Colors.primary,
          padding: 16,
          borderRadius: 12,
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          marginBottom: 24,
        }}
      >
        {isSaving && (
          <ActivityIndicator
            color="#fff"
            size="small"
            style={{ marginRight: 10 }}
          />
        )}
        <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 16 }}>
          {isSaving ? "Kaydediliyor..." : "Kaydet"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
