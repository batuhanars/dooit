import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, RegisterSchemaType } from "../../libs/schemas";
import Toast from "react-native-toast-message";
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
import { registerStyles as styles } from "../../styles/register.styles";
import { useAuthStore } from "../../store/auth-store";

export default function RegisterScreen() {
  const router = useRouter();
  const { register, isLoading: authLoading } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterSchemaType>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      agreeTerms: false, // Checkbox should be boolean
    },
  });

  const onSubmit = async (data: RegisterSchemaType) => {
    try {
      await register(data.email, data.password, data.fullName);

      Toast.show({
        type: "success",
        text1: "Başarılı",
        text2: "Kayıt işleminiz başarıyla gerçekleşti!",
      });

      // Toast'un görünmesi için kısa bir süre bekle sonra yönlendir
      setTimeout(() => {
        router.replace("/auth/login" as any);
      }, 1500);
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Hata",
        text2: error instanceof Error ? error.message : "Kayıt yapılamadı",
      });
    }
  };

  const handleLoginNavigate = () => {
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
              onPress={handleLoginNavigate}
              style={styles.backButton}
              disabled={authLoading}
            >
              <Ionicons name="chevron-back" size={24} color={Colors.text} />
            </TouchableOpacity>
            <Text style={styles.title}>Hesap Oluştur</Text>
            <Text style={styles.subtitle}>
              Dooit&apos;le başla, yapılacaklarını yönet
            </Text>
          </View>

          {/* Form Section */}
          <View style={styles.formSection}>
            {/* Full Name Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Ad Soyad</Text>
              <Controller
                control={control}
                name="fullName"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View style={styles.inputWrapper}>
                    <Ionicons
                      name="person-outline"
                      size={20}
                      color={Colors.secondary}
                      style={styles.inputIcon}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="Adınız ve soyadınız"
                      placeholderTextColor={Colors.gray}
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      editable={!authLoading}
                      autoCapitalize="words"
                    />
                  </View>
                )}
              />
              {errors.fullName && (
                <Text style={{ color: "red", fontSize: 12, marginTop: 4 }}>
                  {errors.fullName.message}
                </Text>
              )}
            </View>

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
                      editable={!authLoading}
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

            {/* Password Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Şifre</Text>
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
                      editable={!authLoading}
                      secureTextEntry={!showPassword}
                      autoCapitalize="none"
                    />
                    <TouchableOpacity
                      onPress={() => setShowPassword(!showPassword)}
                      disabled={authLoading}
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
                      editable={!authLoading}
                      secureTextEntry={!showConfirmPassword}
                      autoCapitalize="none"
                    />
                    <TouchableOpacity
                      onPress={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      disabled={authLoading}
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

            {/* Terms Agreement */}
            <View style={{ marginBottom: 24 }}>
              <View style={[styles.termsSection, { marginBottom: 4 }]}>
                <Controller
                  control={control}
                  name="agreeTerms"
                  render={({ field: { onChange, value } }) => (
                    <TouchableOpacity
                      style={[styles.checkbox, value && styles.checkboxActive]}
                      onPress={() => onChange(!value)}
                      disabled={authLoading}
                    >
                      {value && (
                        <Ionicons
                          name="checkmark"
                          size={16}
                          color={Colors.textInverted}
                        />
                      )}
                    </TouchableOpacity>
                  )}
                />
                <View style={styles.termsText}>
                  <Text style={styles.termsLabel}>Şartları ve Koşulları </Text>
                  <TouchableOpacity disabled={authLoading}>
                    <Text style={styles.termsLink}>okudum</Text>
                  </TouchableOpacity>
                  <Text style={styles.termsLabel}> ve kabul ediyorum</Text>
                </View>
              </View>
              {errors.agreeTerms && (
                <Text style={{ color: "red", fontSize: 12, marginLeft: 36 }}>
                  {errors.agreeTerms.message}
                </Text>
              )}
            </View>

            {/* Register Button */}
            <TouchableOpacity
              style={[
                styles.registerButton,
                authLoading && styles.registerButtonDisabled,
              ]}
              onPress={handleSubmit(onSubmit)}
              disabled={authLoading}
            >
              <Text style={styles.registerButtonText}>
                {authLoading ? "Hesap Oluşturuluyor..." : "Hesap Oluştur"}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Login Link Section */}
          <View style={styles.loginSection}>
            <Text style={styles.loginText}>Zaten hesabın var mı? </Text>
            <TouchableOpacity
              onPress={handleLoginNavigate}
              disabled={authLoading}
            >
              <Text style={styles.loginLink}>Giriş Yap</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
