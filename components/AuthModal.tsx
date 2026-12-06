"use client";

import { useEffect, useState, FormEvent } from "react";
import Link from "next/link";
import {
  X,
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useI18n } from "@/context/I18nContext";
import { AUTH_TEXT } from "@/i18n/authText";
import { SITE } from "@/data/site";

const inputClass =
  "w-full rounded-xl border py-3 pl-9 pr-3 text-base sm:py-2.5 sm:text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all";
const inputStyle = {
  backgroundColor: "var(--surface-2)",
  borderColor: "var(--line)",
  color: "var(--text)",
};

export default function AuthModal() {
  const {
    modal,
    openAuth,
    closeAuth,
    signIn,
    signUp,
    resetPassword,
    configured,
  } = useAuth() as any;
  const { lang, t } = useI18n() as any;

  const a = AUTH_TEXT[lang] || AUTH_TEXT.en;

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [show, setShow] = useState(false);

  useEffect(() => {
    setError("");
    setInfo("");
    setShow(false);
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
  const isRegister = modal === "register";
  const isForgot = modal === "forgot";

  const errorText = (code?: string) =>
    (code && a.errors[code]) || a.errors.authGeneric;

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");

    setBusy(true);
    setError("");
    setInfo("");

    // პაროლის აღდგენა
    if (isForgot) {
      const res = await resetPassword(email);
      setBusy(false);
      if (res?.error) {
        setError(errorText(res.error));
        return;
      }
      setInfo(a.forgotSent);
      return;
    }

    const result = isLogin
      ? await signIn(email, password)
      : await signUp(email, password);
    setBusy(false);

    if (result?.error) {
      setError(errorText(result.error));
      return;
    }
    if (result?.needsConfirm) {
      setInfo(a.confirm);
      return;
    }
    closeAuth();
  };

  const tabClass = (active: boolean) =>
    `rounded-lg py-2 text-sm font-bold transition ${
      active ? "bg-orange-500 text-white shadow" : "hover:opacity-80"
    }`;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={closeAuth}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={isForgot ? a.forgotTitle : a.tabLogin}
        className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-2xl border p-5 shadow-2xl transition-colors sm:rounded-2xl sm:p-6"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--line)",
          color: "var(--text)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* დახურვა */}
        <button
          onClick={closeAuth}
          aria-label={t("close")}
          className="absolute right-4 top-4 rounded-xl p-2 transition hover:opacity-80"
          style={{ backgroundColor: "var(--surface-2)" }}
        >
          <X className="h-5 w-5" />
        </button>

        {/* სათაური / ჩანართები */}
        {isForgot ? (
          <div className="mb-5 pr-12">
            <button
              type="button"
              onClick={() => openAuth("login")}
              className="mb-2 text-xs font-semibold text-orange-500 hover:underline"
            >
              ← {a.back}
            </button>
            <h2 className="text-xl font-bold tracking-wide">{a.forgotTitle}</h2>
            <p className="mt-1 text-xs opacity-70">{a.forgotIntro}</p>
          </div>
        ) : (
          <div
            className="mb-5 mr-12 grid grid-cols-2 gap-1 rounded-xl p-1"
            style={{ backgroundColor: "var(--surface-2)" }}
          >
            <button
              type="button"
              onClick={() => openAuth("login")}
              aria-pressed={isLogin}
              className={tabClass(isLogin)}
            >
              {a.tabLogin}
            </button>
            <button
              type="button"
              onClick={() => openAuth("register")}
              aria-pressed={isRegister}
              className={tabClass(isRegister)}
            >
              {a.tabRegister}
            </button>
          </div>
        )}

        {!configured ? (
          <p className="rounded-xl border border-yellow-500/30 bg-yellow-500/10 p-3 text-xs text-yellow-600 dark:text-yellow-400">
            {a.errors.notConfigured}
          </p>
        ) : (
          <form key={modal} onSubmit={submit} className="space-y-4">
            <div>
              <label
                htmlFor="auth-email"
                className="mb-1 block text-xs font-semibold opacity-80"
              >
                {a.email}
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  id="auth-email"
                  name="email"
                  type="email"
                  required
                  autoFocus
                  autoComplete="email"
                  placeholder="name@example.com"
                  className={inputClass}
                  style={inputStyle}
                />
              </div>
            </div>

            {!isForgot && (
              <div>
                <div className="mb-1 flex items-center justify-between gap-2">
                  <label
                    htmlFor="auth-password"
                    className="block text-xs font-semibold opacity-80"
                  >
                    {a.password}
                  </label>
                  {isLogin && (
                    <button
                      type="button"
                      onClick={() => openAuth("forgot")}
                      className="text-xs font-semibold text-orange-500 hover:underline"
                    >
                      {a.forgot}
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    id="auth-password"
                    name="password"
                    type={show ? "text" : "password"}
                    required
                    minLength={8}
                    autoComplete={isLogin ? "current-password" : "new-password"}
                    placeholder="••••••••"
                    className={`${inputClass} pr-11`}
                    style={inputStyle}
                  />
                  <button
                    type="button"
                    onClick={() => setShow((s) => !s)}
                    aria-label={show ? a.hide : a.show}
                    title={show ? a.hide : a.show}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg p-2 opacity-70 transition hover:opacity-100"
                  >
                    {show ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {isRegister && (
                  <span className="mt-1 block text-[11px] opacity-60">
                    {a.hint}
                  </span>
                )}
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-600 dark:text-red-400"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}
            {info && (
              <div
                role="status"
                className="flex items-start gap-2 rounded-xl border border-green-500/30 bg-green-500/10 p-3 text-xs text-green-700 dark:text-green-400"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{info}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-xl bg-orange-500 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-orange-600 active:scale-95 disabled:opacity-50"
            >
              {busy
                ? a.loading
                : isForgot
                  ? a.send
                  : isLogin
                    ? a.tabLogin
                    : a.create}
            </button>

            {isRegister && (
              <p className="text-center text-[11px] opacity-70">
                {a.consentPre}
                <Link
                  href="/info/terms"
                  onClick={closeAuth}
                  className="underline hover:text-orange-500"
                >
                  {a.terms}
                </Link>
                {a.and}
                <Link
                  href="/info/privacy"
                  onClick={closeAuth}
                  className="underline hover:text-orange-500"
                >
                  {a.privacy}
                </Link>
                {a.consentPost}
              </p>
            )}

            {SITE.demo && (
              <p className="pt-1 text-center text-[11px] opacity-60">
                {a.demo}
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
