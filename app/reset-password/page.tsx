"use client";

import { useEffect, useState, FormEvent } from "react";
import Link from "next/link";
import { Lock, Eye, EyeOff, AlertCircle, CheckCircle2 } from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { useI18n } from "@/context/I18nContext";
import { AUTH_TEXT } from "@/i18n/authText";

type Phase = "checking" | "ready" | "invalid" | "done";

export default function ResetPasswordPage() {
  const { updatePassword, openAuth } = useAuth() as any;
  const { lang } = useI18n() as any;
  const a = AUTH_TEXT[lang] || AUTH_TEXT.en;

  const [phase, setPhase] = useState<Phase>("checking");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // წერილიდან მოსული ბმული ავტომატურად ქმნის დროებით სესიას.
  // ველოდებით, სანამ ის მზად იქნება.
  useEffect(() => {
    const supabase: any = createClient();
    let active = true;

    const { data: sub } = supabase.auth.onAuthStateChange(
      (event: string, session: any) => {
        if (!active) return;
        if (
          event === "PASSWORD_RECOVERY" ||
          (event === "SIGNED_IN" && session)
        ) {
          setPhase((p) => (p === "done" ? p : "ready"));
        }
      },
    );

    supabase.auth.getSession().then(({ data }: { data: { session: any } }) => {
      if (!active) return;
      setPhase((p) =>
        p === "checking" ? (data.session ? "ready" : "invalid") : p,
      );
    });

    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    const res = await updatePassword(password);
    setBusy(false);
    if (res?.error) {
      setError(a.errors[res.error] || a.errors.authGeneric);
      return;
    }
    setPhase("done");
  };

  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <div
        className="rounded-2xl border p-6 shadow-sm"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--line)",
          color: "var(--text)",
        }}
      >
        <h1 className="mb-4 text-2xl font-bold">{a.resetTitle}</h1>

        {phase === "checking" && (
          <p className="animate-pulse text-sm opacity-70">{a.checking}</p>
        )}

        {phase === "invalid" && (
          <div className="space-y-4">
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-400"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{a.invalid}</span>
            </div>
            <button
              onClick={() => openAuth("forgot")}
              className="w-full rounded-xl bg-orange-500 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
            >
              {a.requestNew}
            </button>
          </div>
        )}

        {phase === "ready" && (
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label
                htmlFor="new-password"
                className="mb-1 block text-xs font-semibold opacity-80"
              >
                {a.resetLabel}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  id="new-password"
                  type={show ? "text" : "password"}
                  required
                  minLength={8}
                  autoFocus
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border py-3 pl-9 pr-11 text-base focus:outline-none focus:ring-2 focus:ring-orange-500 sm:py-2.5 sm:text-sm"
                  style={{
                    backgroundColor: "var(--surface-2)",
                    borderColor: "var(--line)",
                    color: "var(--text)",
                  }}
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
              <span className="mt-1 block text-[11px] opacity-60">
                {a.hint}
              </span>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-600 dark:text-red-400"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-xl bg-orange-500 py-3 text-sm font-bold text-white shadow-md transition hover:bg-orange-600 active:scale-95 disabled:opacity-50"
            >
              {busy ? a.loading : a.resetSubmit}
            </button>
          </form>
        )}

        {phase === "done" && (
          <div className="space-y-4">
            <div
              role="status"
              className="flex items-center gap-2 rounded-xl border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-700 dark:text-green-400"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{a.done}</span>
            </div>
            <Link
              href="/"
              className="block rounded-xl bg-orange-500 py-3 text-center text-sm font-bold text-white transition hover:bg-orange-600"
            >
              {a.toShop}
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
