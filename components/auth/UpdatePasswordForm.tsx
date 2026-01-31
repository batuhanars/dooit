import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ActivityIndicator,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Colors } from "../../constants/colors";
import { loginStyles as styles } from "../../styles/login.styles";

// Schema for new password
const updatePasswordSchema = z
  .object({
    password: z.string().min(6, "Şifre en az 6 karakter olmalıdır"),
    confirmPassword: z
      .string()
      .min(6, "Şifre tekrarı en az 6 karakter olmalıdır"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Şifreler eşleşmiyor",
    path: ["confirmPassword"],
  });

type UpdatePasswordSchemaType = z.infer<typeof updatePasswordSchema>;

interface UpdatePasswordFormProps {
  isLoading: boolean;
  onSubmit: (password: string) => Promise<void>;
}

export function UpdatePasswordForm({
  isLoading,
  onSubmit,
}: UpdatePasswordFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [redirectMessage] = useState("Giriş sayfasına yönlendiriliyorsunuz...");

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdatePasswordSchemaType>({
    resolver: zodResolver(updatePasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const handleFormSubmit = async (data: UpdatePasswordSchemaType) => {
    setIsRedirecting(true); // Immediate feedback
    try {
      await onSubmit(data.password);
      // Success is handled by parent (redirecting)
    } catch {
      setIsRedirecting(false); // Reset on error
    }
  };

  return (
    <>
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
            <View style={{ marginTop: 40, alignItems: "center" }}>
              <Ionicons name="key-outline" size={60} color={Colors.primary} />
              <Text style={[styles.title, { marginTop: 20 }]}>
                Yeni Şifre Belirle
              </Text>
              <Text
                style={[
                  styles.subtitle,
                  { textAlign: "center", marginTop: 10 },
                ]}
              >
                Lütfen hesabınız için yeni bir şifre giriniz.
              </Text>
            </View>
          </View>

          {/* Form Section */}
          <View style={styles.formSection}>
            {/* Password Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Yeni Şifre</Text>
              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View style={styles.inputWrapper}>
                    <Ionicons
                      name="lock-closed-outline"
                      size={20}
                      color={Colors.secondary}
                      style={styles.inputIcon}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="En az 6 karakter"
                      placeholderTextColor={Colors.gray}
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      editable={!isLoading && !isRedirecting}
                      secureTextEntry={!showPassword}
                      autoCapitalize="none"
                    />
                    <TouchableOpacity
                      onPress={() => setShowPassword(!showPassword)}
                      disabled={isLoading || isRedirecting}
                      style={styles.eyeButton}
                    >
                      <Ionicons
                        name={showPassword ? "eye-outline" : "eye-off-outline"}
                        size={20}
                        color={Colors.secondary}
                      />
                    </TouchableOpacity>
                  </View>
                )}
              />
              {errors.password && (
                <Text style={{ color: "red", fontSize: 12, marginTop: 4 }}>
                  {errors.password.message}
                </Text>
              )}
            </View>

            {/* Confirm Password Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Şifreyi Onayla</Text>
              <Controller
                control={control}
                name="confirmPassword"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View style={styles.inputWrapper}>
                    <Ionicons
                      name="lock-closed-outline"
                      size={20}
                      color={Colors.secondary}
                      style={styles.inputIcon}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="Şifreyi tekrar giriniz"
                      placeholderTextColor={Colors.gray}
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      editable={!isLoading && !isRedirecting}
                      secureTextEntry={!showConfirmPassword}
                      autoCapitalize="none"
                    />
                    <TouchableOpacity
                      onPress={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      disabled={isLoading || isRedirecting}
                      style={styles.eyeButton}
                    >
                      <Ionicons
                        name={
                          showConfirmPassword
                            ? "eye-outline"
                            : "eye-off-outline"
                        }
                        size={20}
                        color={Colors.secondary}
                      />
                    </TouchableOpacity>
                  </View>
                )}
              />
              {errors.confirmPassword && (
                <Text style={{ color: "red", fontSize: 12, marginTop: 4 }}>
                  {errors.confirmPassword.message}
                </Text>
              )}
            </View>

            {/* Update Button */}
            <TouchableOpacity
              style={[
                styles.loginButton,
                (isLoading || isRedirecting) && styles.loginButtonDisabled,
                {
                  marginTop: 20,
                  flexDirection: "row",
                  justifyContent: "center",
                },
              ]}
              onPress={handleSubmit(handleFormSubmit)}
              disabled={isLoading || isRedirecting}
            >
              {isLoading || isRedirecting ? (
                <ActivityIndicator
                  size="small"
                  color="#fff"
                  style={{ marginRight: 10 }}
                />
              ) : null}
              <Text style={styles.loginButtonText}>
                {isLoading || isRedirecting
                  ? "İşlem Yapılıyor..."
                  : "Şifreyi Güncelle"}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {isRedirecting && (
        <View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(255, 255, 255, 0.9)",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999,
          }}
        >
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text
            style={{
              marginTop: 20,
              fontSize: 16,
              color: Colors.text,
              fontWeight: "600",
            }}
          >
            {redirectMessage}
          </Text>
        </View>
      )}
    </>
  );
}
