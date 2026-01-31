import { Ionicons } from "@expo/vector-icons";
import { Image, ImageSource } from "expo-image";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { emptyStateStyles as styles } from "../../styles/empty-state.styles";

type EmptyStateProps = {
  imageSource: ImageSource;
  message: string;
  onPress?: () => void;
};

export function EmptyState({ imageSource, message, onPress }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Image
        source={imageSource}
        style={styles.illustration}
        contentFit="contain"
      />
      <Text style={styles.emptyText}>{message}</Text>
      {onPress && (
        <TouchableOpacity style={styles.button} onPress={onPress}>
          <Ionicons
            name="add"
            size={24}
            color="white"
            style={{ marginRight: 8 }}
          />
          <Text style={styles.buttonText}>Yeni Liste Oluştur</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
