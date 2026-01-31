import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginSchemaType } from "../../libs/schemas";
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
import { DooitLogo } from "../../components/ui/DooitLogo";
import { useAuthStore } from "../../store/auth-store";
import { loginStyles as styles } from "../../styles/login.styles";
import Toast from "react-native-toast-message";

export default function LoginScreen() {
  const router = useRouter();
  const { login, loginWithGoogle, isLoading: authLoading } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginSchemaType) => {
    try {
      await login(data.email, data.password);

      Toast.show({
        type: "success",
        text1: "Başarılı",
        text2: "Giriş yapıldı!",
      });

      router.replace("/");
    } catch (error) {
      let errorMessage =
        error instanceof Error ? error.message : "Giriş yapılamadı";

      if (errorMessage.includes("Kullanıcı profili oluşturulamadı")) {
        Toast.show({
          type: "error",
          text1: "Profil Hatası",
          text2: "Lütfen tekrar kayıt olunuz.",
        });
      } else if (errorMessage.includes("Invalid login credentials")) {
        Toast.show({
          type: "error",
          text1: "Giriş Hatası",
          text2: "Hatalı giriş veya hesabınız bulunamadı.",
        });
      } else {
        Toast.show({
          type: "error",
          text1: "Giriş Hatası",
          text2: errorMessage,
        });
      }
    }
  };

  const handleRegisterNavigate = () => {
    router.push("/auth/register" as any);
  };

  const handleForgotPassword = () => {
    router.push("/auth/forgot-password" as any);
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
          {/* Logo/Header Section */}
          <View style={styles.headerSection}>
            <DooitLogo
              size="icon-only"
              color="black"
              backgroundColor="yellow"
            />
            <Text style={styles.title}>Dooit&apos;e Hoş Geldin</Text>
            <Text style={styles.subtitle}>
              Yapılacakları yönet, hayatını organize et
            </Text>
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
                      placeholder="Şifrenizi giriniz"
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

            {/* Forgot Password Link */}
            <TouchableOpacity
              onPress={handleForgotPassword}
              disabled={authLoading}
              style={styles.forgotPasswordButton}
            >
              <Text style={styles.forgotPasswordText}>Şifremi Unuttum</Text>
            </TouchableOpacity>

            {/* Login Button */}
            <TouchableOpacity
              style={[
                styles.loginButton,
                authLoading && styles.loginButtonDisabled,
              ]}
              onPress={handleSubmit(onSubmit)}
              disabled={authLoading}
            >
              <Text style={styles.loginButtonText}>
                {authLoading ? "Giriş yapılıyor..." : "Giriş Yap"}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Register Link Section */}
          <View style={styles.registerSection}>
            <Text style={styles.registerText}>Hesabın yok mu? </Text>
            <TouchableOpacity
              onPress={handleRegisterNavigate}
              disabled={authLoading}
            >
              <Text style={styles.registerLink}>Kayıt Ol</Text>
            </TouchableOpacity>
          </View>

          {/* Divider */}
          <View style={styles.dividerSection}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>veya</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social Login Buttons */}
          <View style={styles.socialSection}>
            <TouchableOpacity
              style={styles.socialButton}
              disabled={authLoading}
              onPress={async () => {
                try {
                  await loginWithGoogle();
                } catch {
                  // Error is already handled in store (set into state), but we can also toast it here if we want immediate feedback
                  // However, store `error` state is usually better.
                  // For now, let's just let the store handle the error state.
                }
              }}
            >
              <Ionicons name="logo-google" size={20} color={Colors.text} />
              <Text style={styles.socialButtonText}>Google ile Giriş Yap</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
