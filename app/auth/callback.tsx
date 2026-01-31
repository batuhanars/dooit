import { useRouter, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { supabase } from "../../libs/supabase";
import { Colors } from "../../constants/colors";

export default function AuthCallback() {
  // Bu route, OAuth sağlayıcılarından gelen deep link callback'ini işler.
  // Otomatik yönlendirme yapmak yerine, oturumun kurulmasını bekler.
  const router = useRouter();
  const params = useLocalSearchParams();

  useEffect(() => {
    // 1. URL'de oturum için hash/query parametreleri var mı kontrol et
    const handleSession = async () => {
      // Implicit akış (hash var) ise Supabase istemcisi genellikle bunu otomatik işler.
      // PKCE akışı (code parametresi) var ise ve deep linking otomatik tetiklenmediyse manuel takas gerekebilir.

      const { code } = params;
      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(
          code as string,
        );
        if (error) {
          console.error("Callback Exchange Error:", error);
          // Hata varsa kullanıcıyı login sayfasına yönlendir
          router.replace("/auth/login" as any);
          return;
        }
      }

      // Oturumun kurulup kurulmadığını kontrol et
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session) {
        // Oturum var, kök _layout zaten korumalı yönlendirmeyi yapacaktır (useEffect ile)
        // O yüzden burada elle yönlendirme yapmamıza gerek yok, sadece bekliyoruz.
      } else {
        // Kısa bir süre sonra oturum hala yoksa login'e at.
        // Bu güvenlik amaçlı bir zaman aşımıdır.
        setTimeout(() => {
          router.replace("/auth/login" as any);
        }, 4000);
      }
    };

    handleSession();
  }, [params, router]);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: Colors.background,
      }}
    >
      <ActivityIndicator size="large" color={Colors.primary} />
      <Text style={{ marginTop: 20, color: Colors.text }}>
        Giriş yapılıyor...
      </Text>
    </View>
  );
}
