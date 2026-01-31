import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { supabase } from "../libs/supabase";
import { makeRedirectUri } from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";
import { handleAuthUrl } from "../libs/auth-helpers";
import { AuthState } from "@/libs/types";
import * as Linking from "expo-linking";

// Helper for consistent error handling
const getErrorMessage = (error: unknown, defaultMessage: string): string => {
  console.error(defaultMessage, error);
  return error instanceof Error ? error.message : defaultMessage;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      // --- State ---
      isAuthenticated: false,
      hasOnboarded: false,
      user: null,
      isLoading: false,
      error: null,
      isRecoveryFlow: false,

      // --- Setters ---
      setIsAuthenticated: (value) => set({ isAuthenticated: value }),
      setHasOnboarded: (value) => set({ hasOnboarded: value }),
      setRecoveryFlow: (value) => set({ isRecoveryFlow: value }),

      // --- Initialization ---
      initializeAuth: async () => {
        try {
          set({ isLoading: true });

          // Check for recovery flow on launch
          const url = await Linking.getInitialURL();
          if (
            url &&
            (url.includes("type=recovery") || url.includes("update-password"))
          ) {
            console.log("Recovery flow detected via URL.");
            set({ isRecoveryFlow: true });
          }

          supabase.auth.onAuthStateChange((event, session) => {
            const { isRecoveryFlow } = get();
            console.log(`Auth Event: ${event} | Recovery: ${isRecoveryFlow}`);

            if (event === "PASSWORD_RECOVERY") {
              set({ isRecoveryFlow: true });
              return;
            }

            // Block auto-login if in recovery mode
            if (isRecoveryFlow && event === "SIGNED_IN") {
              console.log("Blocking SIGNED_IN due to recovery mode.");
              return;
            }

            if (session?.user) {
              set({
                isAuthenticated: true,
                user: {
                  id: session.user.id,
                  email: session.user.email,
                  fullName: session.user.user_metadata?.full_name,
                  avatarUrl: session.user.user_metadata?.avatar_url,
                },
                isLoading: false,
              });
            } else {
              if (event === "SIGNED_OUT") {
                set({ isRecoveryFlow: false });
              }
              set({ isAuthenticated: false, user: null, isLoading: false });
            }
          });
        } catch (error) {
          console.error("Auth init error:", error);
        } finally {
          set({ isLoading: false });
        }
      },

      // --- Auth Actions ---
      register: async (email, password, fullName) => {
        try {
          set({ isLoading: true, error: null });
          const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: { data: { full_name: fullName } },
          });

          if (error) throw error;
          console.log("Registered:", data.user?.id);
        } catch (error) {
          set({ error: getErrorMessage(error, "Kayıt başarısız") });
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      login: async (email, password) => {
        try {
          set({ isLoading: true, error: null });
          const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
          });

          if (error) throw error;
          
          if (data.user) {
             // Optimistic update
             set({
              isAuthenticated: true,
              user: {
                id: data.user.id,
                email: data.user.email,
                fullName: data.user.user_metadata?.full_name,
                avatarUrl: data.user.user_metadata?.avatar_url,
              }
             });
          }
        } catch (error) {
          set({ error: getErrorMessage(error, "Giriş başarısız") });
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      loginWithGoogle: async () => {
        try {
          set({ isLoading: true, error: null });
          const redirectUrl = makeRedirectUri({
            scheme: "dooit",
            path: "auth/callback",
          });

          const { data, error } = await supabase.auth.signInWithOAuth({
            provider: "google",
            options: { redirectTo: redirectUrl, skipBrowserRedirect: true },
          });

          if (error) throw error;

          if (data?.url) {
            const result = await WebBrowser.openAuthSessionAsync(
              data.url,
              redirectUrl
            );
            if (result.type === "success" && result.url) {
              const authResult = await handleAuthUrl(result.url);
              if (authResult?.error) throw new Error(authResult.error);
            }
          }
        } catch (error) {
          set({ error: getErrorMessage(error, "Google girişi başarısız") });
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      logout: async () => {
        await supabase.auth.signOut();
        set({ isAuthenticated: false, user: null, isRecoveryFlow: false });
      },

      // --- Profile Actions ---
      sendPasswordResetEmail: async (email) => {
        try {
          set({ isLoading: true, error: null });
          const redirectUrl = makeRedirectUri({
            scheme: "dooit",
            path: "auth/update-password",
          });
          const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: redirectUrl,
          });
          if (error) throw error;
        } catch (error) {
          set({
            error: getErrorMessage(error, "Sıfırlama maili gönderilemedi"),
          });
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      updatePassword: async (newPassword) => {
        try {
          set({ isLoading: true, error: null });
          const { error } = await supabase.auth.updateUser({
            password: newPassword,
          });

          if (error) {
            // Suppress "same password" error to maintain flow
            if (
              error.message?.includes("different") ||
              error.message?.includes("same")
            ) {
              console.log("Same password treated as success.");
              return;
            }
            throw error;
          }
        } catch (error) {
          set({ error: getErrorMessage(error, "Şifre güncellenemedi") });
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      updateProfile: async (fullName, avatarUrl) => {
        try {
          set({ isLoading: true, error: null });
          const { data, error } = await supabase.auth.updateUser({
            data: { full_name: fullName, avatar_url: avatarUrl },
          });

          if (error) throw error;

          const currentUser = get().user;
          if (currentUser && data.user) {
            set({
              user: {
                ...currentUser,
                fullName: data.user.user_metadata.full_name,
                avatarUrl: data.user.user_metadata.avatar_url,
              },
            });
          }
        } catch (error) {
          set({ error: getErrorMessage(error, "Profil güncellenemedi") });
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      uploadAvatar: async (uri) => {
        try {
          set({ error: null });
          const user = get().user;
          if (!user?.id) throw new Error("User not found");

          const response = await fetch(uri);
          const blob = await response.blob();
          const arrayBuffer = await new Response(blob).arrayBuffer();
          const fileExt = uri.split(".").pop()?.toLowerCase() || "jpeg";
          const filePath = `${user.id}/${Date.now()}.${fileExt}`;

          const { error: uploadError } = await supabase.storage
            .from("avatars")
            .upload(filePath, arrayBuffer, {
              contentType: `image/${fileExt}`,
              upsert: true,
            });

          if (uploadError) throw uploadError;

          const { data } = supabase.storage
            .from("avatars")
            .getPublicUrl(filePath);
          return data.publicUrl;
        } catch (error) {
          console.error("Avatar Upload Exception:", error);
          return null;
        }
      },
    }),
    {
      name: "dooit-auth-storage",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        hasOnboarded: state.hasOnboarded,
        user: state.user,
      }),
    }
  )
);
