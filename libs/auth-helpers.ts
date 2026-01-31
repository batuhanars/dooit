import { supabase } from "./supabase";

type AuthResult = {
  success: boolean;
  error?: string;
};

export const handleAuthParams = async (params: {
  access_token?: string | string[];
  refresh_token?: string | string[];
  code?: string | string[];
  error?: string | string[];
}): Promise<AuthResult | null> => {
  const { access_token, refresh_token, code, error } = params;

  if (error) {
    return { success: false, error: Array.isArray(error) ? error[0] : error };
  }

  // Implicit Flow (Hash üzerinden gelen parametreler)
  if (access_token && refresh_token) {
    const { error: sessionError } = await supabase.auth.setSession({
      access_token: Array.isArray(access_token) ? access_token[0] : access_token,
      refresh_token: Array.isArray(refresh_token) ? refresh_token[0] : refresh_token,
    });
    if (sessionError) return { success: false, error: sessionError.message };
    return { success: true };
  }

  // PKCE Flow (Code değişimi gerektirir)
  if (code) {
    const { data, error: codeError } = await supabase.auth.exchangeCodeForSession(
        Array.isArray(code) ? code[0] : code
    );
    if (codeError) return { success: false, error: codeError.message };
    if (data.session) return { success: true };
  }

  return null; // İlgili parametre bulunamadı
};

export const handleAuthUrl = async (url: string): Promise<AuthResult | null> => {
   // PKCE Flow (Deep Link query parametresinden gelen kod)
   if (url.includes("code=")) {
    const urlObj = new URL(url);
    const code = urlObj.searchParams.get("code");
    if (code) {
      const { data, error } = await supabase.auth.exchangeCodeForSession(code);
      if (error) return { success: false, error: error.message };
      if (data.session) return { success: true };
    }
  }
  // Implicit Flow (Legacy - Eski yöntem)
  else if (url.includes("access_token") && url.includes("refresh_token")) {
    const urlObj = new URL(url);
    const hash = urlObj.hash.replace(/^#/, "");
    const urlParams = new URLSearchParams(hash);
    const access_token = urlParams.get("access_token");
    const refresh_token = urlParams.get("refresh_token");

    if (access_token && refresh_token) {
      const { error } = await supabase.auth.setSession({
        access_token,
        refresh_token,
      });
      if (error) return { success: false, error: error.message };
      return { success: true };
    }
  }
  return null;
};
