import { useRouter } from "expo-router";
import React from "react";
import { StatusBar, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { DooitLogo } from "../components/ui/DooitLogo";
import { useAuthStore } from "../store/auth-store";
import { onboardingStyles as styles } from "../styles/onboarding.styles";

export default function OnboardingScreen() {
  const { setHasOnboarded } = useAuthStore();
  const router = useRouter();

  const handleContinue = async () => {
    await setHasOnboarded(true);
    router.replace("/");
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.content}>
        {/* Logo Section (Now includes title) */}
        <View style={styles.logoContainer}>
          <DooitLogo />
        </View>

        {/* Text Section (Only Subtitle) */}
        <View style={styles.textContainer}>
          <Text style={styles.subtitle}>
            Yapman gerekenleri not al.{"\n"}Hem de her gün.
          </Text>
        </View>

        {/* Footer Section */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.button} onPress={handleContinue}>
            <Text style={styles.buttonText}>Devam Et</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
