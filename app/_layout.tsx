import { Stack } from "expo-router";
import React, { useEffect } from "react";
import { useAuthStore } from "../store/auth-store";
import Toast from "react-native-toast-message";
import { toastConfig } from "@/components/ui/ToastConfig";
import * as Notifications from "expo-notifications";
import { ActivityIndicator, View, Platform } from "react-native";
import { Colors } from "@/constants/colors";

import { usePushNotifications } from "@/hooks/usePushNotifications";

function RootLayoutContent() {
  const { hasOnboarded, isAuthenticated, isLoading, initializeAuth } =
    useAuthStore();

  usePushNotifications();

  // Remove debug logs
  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  if (isLoading) {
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
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Onboarding Guard */}
      <Stack.Protected guard={!hasOnboarded}>
        <Stack.Screen name="onboarding" />
      </Stack.Protected>

      {/* App Routes - Only accessible after onboarding */}
      <Stack.Protected guard={hasOnboarded}>
        <Stack.Protected guard={isAuthenticated}>
          <Stack.Screen name="index" />
          <Stack.Screen name="create-todo" />
          <Stack.Screen name="todo-detail/[id]" />
        </Stack.Protected>

        {/* Auth Routes - Only accessible after onboarding but before login */}
        <Stack.Protected guard={!isAuthenticated}>
          <Stack.Screen name="auth/login" />
          <Stack.Screen name="auth/register" />
          <Stack.Screen name="auth/forgot-password" />
          <Stack.Screen name="auth/callback" options={{ headerShown: false }} />
        </Stack.Protected>

        {/* Protected Routes */}
        <Stack.Protected guard={isAuthenticated}>
          {/* Other protected routes */}
        </Stack.Protected>
      </Stack.Protected>

      <Stack.Screen
        name="auth/update-password"
        options={{ headerShown: false }}
      />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <>
      <RootLayoutContent />
      <Toast config={toastConfig} />
    </>
  );
}
