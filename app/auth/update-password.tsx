import { useRouter, useLocalSearchParams } from "expo-router";
import * as Linking from "expo-linking";
import React, { useState, useEffect } from "react";
import { ActivityIndicator, StatusBar, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../../constants/colors";
import { loginStyles as styles } from "../../styles/login.styles";
import { useAuthStore } from "../../store/auth-store";
import { supabase } from "../../libs/supabase";
import Toast from "react-native-toast-message";
import { InvalidLinkState } from "../../components/auth/InvalidLinkState";
import { UpdatePasswordForm } from "../../components/auth/UpdatePasswordForm";
import { handleAuthParams, handleAuthUrl } from "../../libs/auth-helpers";

export default function UpdatePasswordScreen() {
  const router = useRouter();
  const { updatePassword, logout, isLoading, setRecoveryFlow } = useAuthStore();

  useEffect(() => {
    setRecoveryFlow(true);
  }, [setRecoveryFlow]);

  // ... (rest of the code)

  // 'loading': Link kontrol ediliyor
  // 'ready': Oturum açıldı, form göster
  // 'error': Link geçersiz veya oturum açılamadı
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );

  const params = useLocalSearchParams();
  const linkedUrl = Linking.useURL(); // <--- NEW HOOK

  // 1. Parametreleri Dinle (Routing tabanlı tokenlar)
  useEffect(() => {
    const checkParams = async () => {
      if (!params) return;
      const result = await handleAuthParams(params);
      if (result) {
        if (result.success) setStatus("ready");
        else console.error("Params Error:", result.error);
      }
    };
    checkParams();
  }, [params]);

  // 2. URL'yi Dinle (Deep Link tabanlı tokenlar - Hook)
  useEffect(() => {
    const handleLink = async (url: string) => {
      const result = await handleAuthUrl(url);
      if (result) {
        if (result.success) setStatus("ready");
        else console.error("Link Error:", result.error);
      }
    };

    if (linkedUrl) handleLink(linkedUrl);
  }, [linkedUrl]);

  // 3. Mount Mantığı (Mevcut Oturum Kontrolü)
  useEffect(() => {
    let isMounted = true;
    const log = (msg: string) => {
      console.log("[Mount] " + msg);
    };

    const checkSession = async () => {
      log("Checking session...");
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session && isMounted) {
        log("Session found! User: " + session.user.email);
        setStatus("ready");
      } else {
        log("No session.");
      }
    };
    checkSession();

    // Supabase Auth Durum Değişikliklerini Dinle
    const {
      data: { subscription: authListener },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      log("Auth Event: " + event);
      if ((event === "PASSWORD_RECOVERY" || event === "SIGNED_IN") && session) {
        log("Session established via Event!");
        if (isMounted) setStatus("ready");
      }
    });

    // Güvenlik Zaman Aşımı
    const timer = setTimeout(() => {
      if (isMounted) {
        log("Safety Timeout Reached. Checking status...");
        setStatus((prev) => {
          if (prev === "loading") return "error";
          return prev;
        });
      }
    }, 10000); // 10 seconds

    return () => {
      isMounted = false;
      authListener.unsubscribe();
      clearTimeout(timer);
    };
  }, []);

  const handlePasswordUpdate = async (password: string) => {
    try {
      if (status !== "ready") return;

      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        setStatus("error");
        Toast.show({
          type: "error",
          text1: "Hata",
          text2: "Oturum kaybedildi.",
        });
        return;
      }

      await updatePassword(password);

      Toast.show({
        type: "success",
        text1: "Şifre Güncellendi",
        text2: "Giriş sayfasına yönlendiriliyorsunuz...",
      });

      await logout();
      router.replace("/auth/login" as any);
    } catch (error: any) {
      console.error("Update password error details:", error);

      let errorMessage = "Güncelleme başarısız.";

      if (error.message) {
        errorMessage = error.message;
      }

      Toast.show({
        type: "error",
        text1: "Hata",
        text2: errorMessage,
      });

      // Diğer hatalarda formda kal
      throw error;
    }
  };

  if (status === "loading") {
    return (
      <SafeAreaView style={styles.container}>
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            padding: 20,
          }}
        >
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={{ marginTop: 20, color: Colors.text }}>
            Bağlantı kontrol ediliyor...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (status === "error") {
    return (
      <SafeAreaView style={styles.container}>
        <InvalidLinkState
          onRetry={() => {
            setStatus("loading");
            Linking.getInitialURL().then(() => {
              router.replace("/"); // Go home to restart
            });
          }}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      <UpdatePasswordForm
        isLoading={isLoading}
        onSubmit={handlePasswordUpdate}
      />
    </SafeAreaView>
  );
}
