"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X, MessageCircle } from "lucide-react";
import { useI18n } from "@/context/I18nContext";
import { useAuth } from "@/context/AuthContext";
import { LANGS, CURRENCIES, Lang, Currency } from "@/i18n/masterDictionary";
import { LEGAL_SLUGS, legalPages } from "@/i18n/legalDictionary";

type Theme = "light" | "dark" | "comfort";

// sw: [ფონი, ბარათი] გადახედვისთვის
const THEMES: {
  id: Theme;
  key: "themeLight" | "themeDark" | "themeComfort";
  sw: [string, string];
}[] = [
  { id: "light", key: "themeLight", sw: ["#ffffff", "#f3f4f6"] },
  { id: "dark", key: "themeDark", sw: ["#12141a", "#272c3a"] },
  { id: "comfort", key: "themeComfort", sw: ["#f1e7d0", "#efe4cc"] },
];

const fieldStyle = {
  backgroundColor: "var(--surface)",
  borderColor: "var(--line)",
  color: "var(--text)",
};

export default function SettingsPanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { lang, setLang, currency, setCurrency, t } = useI18n() as any;
  const { user, signOut, openAuth } = useAuth() as any;
  const [theme, setThemeState] = useState<Theme>("light");

  useEffect(() => {
    if (!open) return;
    const current = document.documentElement.getAttribute("data-theme");
    if (current === "light" || current === "dark" || current === "comfort") {
      setThemeState(current);
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const setTheme = (th: Theme) => {
    setThemeState(th);
    const root = document.documentElement;

    // რბილი გადასვლა მხოლოდ შეცვლის მომენტში
    root.classList.add("theme-transition");
    root.setAttribute("data-theme", th);
    if (th === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    window.setTimeout(() => root.classList.remove("theme-transition"), 350);

    try {
      localStorage.setItem("nyxavor-theme", th);
    } catch {}
  };

  const goAuth = (mode: "login" | "register") => {
    onClose();
    openAuth(mode);
  };

  const openLiveChat = () => {
    onClose();
    if (typeof window === "undefined") return;
    const crisp = (window as any).$crisp;
    if (crisp) {
      crisp.push(["do", "chat:show"]);
      crisp.push(["do", "chat:open"]);
    } else {
      // ჩატი ჩართული არ არის, რადგან ქუქიებზე თანხმობა ჯერ არ მიცემულა
      window.dispatchEvent(new Event("nyxavor-cookie-settings"));
    }
  };

  const linkRow =
    "block w-full rounded-lg px-2 py-2.5 text-left text-sm font-medium text-orange-500 transition hover:bg-black/5 dark:hover:bg-white/10";

  return (
    <>
      <div
        className="fixed inset-0 z-[55] bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t("settings")}
        className="fixed inset-x-2 top-2 z-[60] max-h-[calc(100vh-1rem)] overflow-y-auto rounded-2xl border p-5 shadow-2xl sm:inset-x-auto sm:right-4 sm:top-4 sm:w-96"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--line)",
          color: "var(--text)",
        }}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-extrabold">⚙️ {t("settings")}</h2>
          <button
            onClick={onClose}
            aria-label={t("close")}
            className="rounded-full p-2 transition hover:opacity-70"
            style={{ backgroundColor: "var(--surface-2)" }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* ანგარიში */}
        <section
          className="mb-5 rounded-xl border p-4"
          style={{
            backgroundColor: "var(--surface-2)",
            borderColor: "var(--line)",
          }}
        >
          <p className="mb-2 text-sm font-bold">{t("account")}</p>
          {user ? (
            <>
              <p className="text-xs" style={{ color: "var(--muted-2)" }}>
                {t("signedInAs")}
              </p>
              <p className="mt-0.5 break-all text-sm font-semibold">
                {user.email}
              </p>
              <div className="mt-3 flex gap-2">
                <Link
                  href="/profile"
                  onClick={onClose}
                  className="flex-1 rounded-full bg-orange-500 px-4 py-2 text-center text-sm font-bold text-white transition hover:bg-orange-600"
                >
                  {t("profile")}
                </Link>
                <button
                  onClick={async () => {
                    await signOut();
                    onClose();
                  }}
                  className="flex-1 rounded-full border px-4 py-2 text-sm font-semibold transition hover:opacity-80"
                  style={fieldStyle}
                >
                  {t("signOut")}
                </button>
              </div>
            </>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={() => goAuth("login")}
                className="flex-1 rounded-full bg-orange-500 px-3 py-2 text-sm font-bold text-white shadow transition hover:bg-orange-600"
              >
                {t("signIn")}
              </button>
              <button
                onClick={() => goAuth("register")}
                className="flex-1 rounded-full border px-3 py-2 text-sm font-semibold transition hover:opacity-80"
                style={fieldStyle}
              >
                {t("register")}
              </button>
            </div>
          )}
        </section>

        {/* ენა და ვალუტა */}
        <div className="mb-5 grid grid-cols-2 gap-3">
          <label className="block text-sm font-medium">
            {t("language")}
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
              className="mt-1 w-full cursor-pointer rounded-lg border px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
              style={fieldStyle}
            >
              {LANGS.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-medium">
            {t("currency")}
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as Currency)}
              className="mt-1 w-full cursor-pointer rounded-lg border px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
              style={fieldStyle}
            >
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* იერსახე (თემა) */}
        <section className="mb-5">
          <p className="mb-2 text-sm font-medium">{t("theme")}</p>
          <div className="grid grid-cols-3 gap-2">
            {THEMES.map((th) => {
              const active = theme === th.id;
              return (
                <button
                  key={th.id}
                  onClick={() => setTheme(th.id)}
                  aria-pressed={active}
                  className={`rounded-xl border p-2 text-xs font-semibold transition ${
                    active
                      ? "border-orange-500 ring-2 ring-orange-500/40"
                      : "hover:opacity-80"
                  }`}
                  style={{
                    backgroundColor: "var(--surface-2)",
                    borderColor: active ? undefined : "var(--line)",
                  }}
                >
                  {/* ფერების გადახედვა */}
                  <span
                    className="mb-1.5 flex h-10 w-full items-end gap-1 rounded-lg border p-1"
                    style={{
                      backgroundColor: th.sw[0],
                      borderColor: "var(--line)",
                    }}
                    aria-hidden="true"
                  >
                    <span
                      className="h-4 flex-1 rounded"
                      style={{ backgroundColor: th.sw[1] }}
                    />
                    <span className="h-4 w-3 rounded bg-orange-500" />
                  </span>
                  {t(th.key)}
                </button>
              );
            })}
          </div>
        </section>

        {/* დახმარება */}
        <section>
          <p className="mb-2 text-sm font-medium">{t("help")}</p>
          <ul className="space-y-0.5">
            <li>
              <button onClick={openLiveChat} className={linkRow}>
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  {t("help")}
                </span>
              </button>
            </li>
            {LEGAL_SLUGS.map((slug) => (
              <li key={slug}>
                <Link
                  href={`/info/${slug}`}
                  onClick={onClose}
                  className={linkRow}
                >
                  {(legalPages[slug]?.title as any)?.[lang] ||
                    legalPages[slug]?.title["en"] ||
                    t(slug)}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
