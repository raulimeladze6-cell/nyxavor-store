"use client";

import { useEffect, useState, FormEvent } from "react";
import { useAuth } from "@/context/AuthContext";
import { useI18n } from "@/context/I18nContext";
import { accountText } from "@/i18n/accountDictionary";
import { SITE } from "@/data/site";
import { X, Mail, Lock, AlertCircle, CheckCircle2 } from "lucide-react";

export default function AuthModal() {
  const { modal, openAuth, closeAuth, signIn, signUp, configured } =
    useAuth() as any;
  const { lang, t } = useI18n() as any;

  const a = (accountText as any)[lang] || accountText["en"];

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  useEffect(() => {
    setError("");
    setInfo("");
  }, [modal]);

  useEffect(() => {
    if (!modal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAuth();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modal, closeAuth]);

  if (!modal) return null;
  const isLogin = modal === "login";

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");

    setBusy(true);
    setError("");
    setInfo("");
    const result = isLogin
      ? await signIn(email, password)
      : await signUp(email, password);
    setBusy(false);

    if (result?.error) {
      setError(a[result.error] ?? result.error);
      return;
    }
    if (result?.needsConfirm) {
      setInfo(
        a.confirmEmail ?? "გთხოვთ შეამოწმოთ თქვენი ელ-ფოსტა დასადასტურებლად.",
      );
      return;
    }
    closeAuth();
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={closeAuth}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-full max-w-md p-6 rounded-2xl shadow-2xl border transition-colors"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--line)",
          color: "var(--text)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* CLOSE BUTTON */}
        <button
          onClick={closeAuth}
          aria-label={t("close") || "დახურვა"}
          className="absolute top-4 right-4 p-2 rounded-xl transition hover:opacity-80"
          style={{ backgroundColor: "var(--surface-2)" }}
        >
          <X className="w-5 h-5" />
        </button>

        {/* TITLE */}
        <h2 className="text-xl font-bold mb-6 tracking-wide">
          {isLogin ? "ავტორიზაცია" : "რეგისტრაცია"}
        </h2>

        {!configured ? (
          <p className="rounded-xl bg-yellow-500/10 border border-yellow-500/20 p-3 text-xs text-yellow-500">
            {a.notConfigured ?? "ავტორიზაცია არ არის კონფიგურირებული."}
          </p>
        ) : (
          <form key={modal} onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold mb-1 opacity-80">
                ელ-ფოსტა
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="name@example.com"
                  className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 border transition-all"
                  style={{
                    backgroundColor: "var(--surface-2)",
                    borderColor: "var(--line)",
                    color: "var(--text)",
                  }}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1 opacity-80">
                პაროლი
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  name="password"
                  type="password"
                  required
                  minLength={8}
                  autoComplete={isLogin ? "current-password" : "new-password"}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 border transition-all"
                  style={{
                    backgroundColor: "var(--surface-2)",
                    borderColor: "var(--line)",
                    color: "var(--text)",
                  }}
                />
              </div>
              {!isLogin && (
                <span className="mt-1 block text-[10px] opacity-60">
                  {a.passwordHint ?? "მინიმუმ 8 სიმბოლო"}
                </span>
              )}
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}
            {info && (
              <div className="p-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-500 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{info}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full py-3 rounded-xl font-bold text-xs bg-orange-500 hover:bg-orange-600 text-white transition-all shadow-md active:scale-95 disabled:opacity-50"
            >
              {busy ? "იტვირთება..." : isLogin ? "შესვლა" : "რეგისტრაცია"}
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => openAuth(isLogin ? "register" : "login")}
                className="text-xs font-semibold text-orange-500 hover:underline"
              >
                {isLogin
                  ? "არ გაქვს ანგარიში? დარეგისტრირდი"
                  : "უკვე გაქვს ანგარიში? შესვლა"}
              </button>
            </div>

            {SITE.demo && (
              <p className="text-[10px] opacity-60 text-center pt-1">
                {a.demoAuthNote ?? "დემო რეჟიმი აქტიურია"}
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
