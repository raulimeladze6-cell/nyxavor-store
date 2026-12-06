"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/utils/supabase/client";

export type AuthMode = "login" | "register" | "forgot";
export type AuthError =
  | "authInvalid"
  | "authExists"
  | "authWeak"
  | "authUnconfirmed"
  | "authRate"
  | "authSame"
  | "authGeneric"
  | "notConfigured";
export type AuthResult = { error?: AuthError; needsConfirm?: boolean };

type AuthContextType = {
  user: User | null;
  configured: boolean;
  modal: AuthMode | null;
  openAuth: (mode?: AuthMode) => void;
  closeAuth: () => void;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signUp: (email: string, password: string) => Promise<AuthResult>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<AuthResult>;
  updatePassword: (password: string) => Promise<AuthResult>;
};

const AuthContext = createContext<AuthContextType | null>(null);

function mapError(message: string, code?: string): AuthError {
  const m = (message || "").toLowerCase();
  if (
    code === "over_email_send_rate_limit" ||
    code === "over_request_rate_limit" ||
    m.includes("rate limit") ||
    m.includes("too many")
  )
    return "authRate";
  if (m.includes("not confirmed")) return "authUnconfirmed";
  if (m.includes("invalid login") || m.includes("invalid credentials"))
    return "authInvalid";
  if (m.includes("already registered") || m.includes("already been registered"))
    return "authExists";
  if (m.includes("different from the old")) return "authSame";
  if (m.includes("password")) return "authWeak";
  return "authGeneric";
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [modal, setModal] = useState<AuthMode | null>(null);

  const configured = !!(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  const supabase: any =
    typeof window !== "undefined" && configured ? createClient() : null;

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }: { data: { session: any } }) => {
      setUser(data.session?.user ?? null);
    });
    const { data } = supabase.auth.onAuthStateChange(
      (_event: any, session: any) => {
        setUser(session?.user ?? null);
      },
    );
    return () => data.subscription.unsubscribe();
  }, [supabase]);

  const openAuth = useCallback(
    (mode: AuthMode = "login") => setModal(mode),
    [],
  );
  const closeAuth = useCallback(() => setModal(null), []);

  const signIn = async (
    email: string,
    password: string,
  ): Promise<AuthResult> => {
    if (!supabase) return { error: "notConfigured" };
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return error ? { error: mapError(error.message, error.code) } : {};
  };

  const signUp = async (
    email: string,
    password: string,
  ): Promise<AuthResult> => {
    if (!supabase) return { error: "notConfigured" };
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${window.location.origin}/` },
    });
    if (error) return { error: mapError(error.message, error.code) };
    return data.session ? {} : { needsConfirm: true };
  };

  const signOut = async () => {
    if (supabase) await supabase.auth.signOut();
  };

  // წერილი პაროლის აღსადგენად (ბმული /reset-password გვერდზე მიდის)
  const resetPassword = async (email: string): Promise<AuthResult> => {
    if (!supabase) return { error: "notConfigured" };
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    return error ? { error: mapError(error.message, error.code) } : {};
  };

  const updatePassword = async (password: string): Promise<AuthResult> => {
    if (!supabase) return { error: "notConfigured" };
    const { error } = await supabase.auth.updateUser({ password });
    return error ? { error: mapError(error.message, error.code) } : {};
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        configured,
        modal,
        openAuth,
        closeAuth,
        signIn,
        signUp,
        signOut,
        resetPassword,
        updatePassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth უნდა გამოიყენო AuthProvider-ის შიგნით");
  return ctx;
}
