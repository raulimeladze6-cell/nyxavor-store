"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useI18n } from "@/context/I18nContext";

const TEXT: Record<
  string,
  { title: string; body: string; retry: string; home: string }
> = {
  en: {
    title: "Something went wrong",
    body: "An unexpected error occurred. Please try again.",
    retry: "Try again",
    home: "Back to the shop",
  },
  ka: {
    title: "რაღაც შეცდომა მოხდა",
    body: "მოულოდნელი შეცდომა მოხდა. გთხოვთ, სცადოთ თავიდან.",
    retry: "თავიდან ცდა",
    home: "მაღაზიაში დაბრუნება",
  },
  de: {
    title: "Etwas ist schiefgelaufen",
    body: "Ein unerwarteter Fehler ist aufgetreten. Bitte versuchen Sie es erneut.",
    retry: "Erneut versuchen",
    home: "Zurück zum Shop",
  },
  fr: {
    title: "Une erreur est survenue",
    body: "Une erreur inattendue s'est produite. Veuillez réessayer.",
    retry: "Réessayer",
    home: "Retour à la boutique",
  },
};

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { lang } = useI18n();
  const text = TEXT[lang] || TEXT.en;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="text-2xl font-extrabold">{text.title}</h1>
      <p className="mt-2 text-gray-500 dark:text-gray-400">{text.body}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          onClick={() => reset()}
          className="rounded-full bg-gradient-to-r from-pink-500 to-orange-500 px-6 py-3 font-bold text-white shadow-lg transition hover:opacity-90"
        >
          {text.retry}
        </button>
        <Link
          href="/"
          className="rounded-full border border-gray-300 px-6 py-3 font-bold transition hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
        >
          {text.home}
        </Link>
      </div>
    </main>
  );
}
