"use client";

import Link from "next/link";
import { useI18n } from "@/context/I18nContext";

const TEXT: Record<
  string,
  { title: string; body: string; home: string; contact: string }
> = {
  en: {
    title: "Page not found",
    body: "The page you are looking for does not exist or has been moved.",
    home: "Back to the shop",
    contact: "Contact us",
  },
  ka: {
    title: "გვერდი ვერ მოიძებნა",
    body: "გვერდი, რომელსაც ეძებთ, არ არსებობს ან გადატანილია.",
    home: "მაღაზიაში დაბრუნება",
    contact: "დაგვიკავშირდით",
  },
  de: {
    title: "Seite nicht gefunden",
    body: "Die gesuchte Seite existiert nicht oder wurde verschoben.",
    home: "Zurück zum Shop",
    contact: "Kontakt",
  },
  fr: {
    title: "Page introuvable",
    body: "La page que vous cherchez n'existe pas ou a été déplacée.",
    home: "Retour à la boutique",
    contact: "Nous contacter",
  },
  ru: {
    title: "Страница не найдена",
    body: "Страница, которую вы ищете, не существует или была перемещена.",
    home: "Вернуться в магазин",
    contact: "Связаться с нами",
  },
  es: {
    title: "Página no encontrada",
    body: "La página que busca no existe o ha sido movida.",
    home: "Volver a la tienda",
    contact: "Contacto",
  },
};

export default function NotFound() {
  const { lang } = useI18n();
  const text = TEXT[lang] || TEXT.en;

  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <p className="bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-7xl font-black text-transparent">
        404
      </p>
      <h1 className="mt-4 text-2xl font-extrabold">{text.title}</h1>
      <p className="mt-2 text-gray-500 dark:text-gray-400">{text.body}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-gradient-to-r from-pink-500 to-orange-500 px-6 py-3 font-bold text-white shadow-lg transition hover:opacity-90"
        >
          {text.home}
        </Link>
        <Link
          href="/info/contact"
          className="rounded-full border border-gray-300 px-6 py-3 font-bold transition hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
        >
          {text.contact}
        </Link>
      </div>
    </main>
  );
}
