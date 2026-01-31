import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Colors } from "../../constants/colors";
import { loginStyles as styles } from "../../styles/login.styles"; // Reuse login styles
import { useAuthStore } from "../../store/auth-store";
import Toast from "react-native-toast-message";

// Schema for email only
const forgotPasswordSchema = z.object({
  email: z.string().email("Geçerli bir email adresi giriniz"),
});

type ForgotPasswordSchemaType = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const { sendPasswordResetEmail, isLoading } = useAuthStore();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordSchemaType>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: ForgotPasswordSchemaType) => {
    try {
      await sendPasswordResetEmail(data.email);

      Toast.show({
        type: "success",
        text1: "E-posta Gönderildi",
      });

      // Redirect to login after a delay
      setTimeout(() => {
        router.replace("/auth/login" as any);
      }, 2000);
    } catch {
      // Error is already handled/set in store but we show toast
      Toast.show({
        type: "error",
        text1: "Hata",
        text2: "İşlem başarısız oldu. Lütfen tekrar deneyin.",
      });
    }
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header Section */}
          <View style={styles.headerSection}>
            <TouchableOpacity
              onPress={handleBack}
              style={{
                alignSelf: "flex-start",
                padding: 10,
                marginLeft: -10, // Align icon with text
              }}
            >
              <Ionicons name="chevron-back" size={28} color={Colors.text} />
            </TouchableOpacity>

            <View style={{ alignItems: "center" }}>
              <Ionicons
                name="lock-open-outline"
                size={60}
                color={Colors.primary}
              />
              <Text style={[styles.title, { marginTop: 20 }]}>
                Şifremi Unuttum
              </Text>
              <Text
                style={[
                  styles.subtitle,
                  { textAlign: "center", marginTop: 10 },
                ]}
              >
                Lütfen hesabınıza kayıtlı e-posta adresinizi giriniz. Size şifre
                sıfırlama bağlantısı göndereceğiz.
              </Text>
            </View>
          </View>

          {/* Form Section */}
          <View style={styles.formSection}>
            {/* Email Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email Adresi</Text>
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View style={styles.inputWrapper}>
                    <Ionicons
                      name="mail-outline"
                      size={20}
                      color={Colors.secondary}
                      style={styles.inputIcon}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="ornek@email.com"
                      placeholderTextColor={Colors.gray}
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      editable={!isLoading}
                      keyboardType="email-address"
                      autoCapitalize="none"
                    />
                  </View>
                )}
              />
              {errors.email && (
                <Text style={{ color: "red", fontSize: 12, marginTop: 4 }}>
                  {errors.email.message}
                </Text>
              )}
            </View>

            {/* Send Button */}
            <TouchableOpacity
              style={[
                styles.loginButton,
                isLoading && styles.loginButtonDisabled,
                { marginTop: 20 },
              ]}
              onPress={handleSubmit(onSubmit)}
              disabled={isLoading}
            >
              <Text style={styles.loginButtonText}>
                {isLoading ? "Gönderiliyor..." : "Bağlantıyı Gönder"}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
