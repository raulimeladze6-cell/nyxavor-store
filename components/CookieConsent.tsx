"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { useI18n } from "@/context/I18nContext";

type Choice = "all" | "necessary";
const KEY = "nyxavor-cookie-consent";

const TEXT: Record<
  string,
  { title: string; body: string; accept: string; reject: string; more: string }
> = {
  en: {
    title: "Cookies and similar technologies",
    body: "We use essential storage to run the store (cart, language, login). With your permission we also load the live chat (Crisp) and visit statistics (Vercel Analytics, Speed Insights).",
    accept: "Accept all",
    reject: "Only essential",
    more: "Privacy Policy",
  },
  ka: {
    title: "ქუქიები და მსგავსი ტექნოლოგიები",
    body: "მაღაზიის მუშაობისთვის ვიყენებთ აუცილებელ მეხსიერებას (კალათა, ენა, შესვლა). თქვენი ნებართვით ვტვირთავთ ონლაინ ჩატსაც (Crisp) და ვიზიტების სტატისტიკასაც (Vercel Analytics, Speed Insights).",
    accept: "ყველას მიღება",
    reject: "მხოლოდ აუცილებელი",
    more: "კონფიდენციალურობის პოლიტიკა",
  },
  de: {
    title: "Cookies und ähnliche Technologien",
    body: "Wir verwenden notwendigen Speicher für den Shop (Warenkorb, Sprache, Login). Mit Ihrer Erlaubnis laden wir zusätzlich den Live-Chat (Crisp) und Besuchsstatistiken (Vercel Analytics, Speed Insights).",
    accept: "Alle akzeptieren",
    reject: "Nur notwendige",
    more: "Datenschutzerklärung",
  },
  fr: {
    title: "Cookies et technologies similaires",
    body: "Nous utilisons un stockage essentiel au fonctionnement de la boutique (panier, langue, connexion). Avec votre accord, nous chargeons aussi le chat en direct (Crisp) et les statistiques de visite (Vercel Analytics, Speed Insights).",
    accept: "Tout accepter",
    reject: "Uniquement l'essentiel",
    more: "Politique de confidentialité",
  },
  ru: {
    title: "Файлы cookie и похожие технологии",
    body: "Мы используем необходимое хранилище для работы магазина (корзина, язык, вход). С вашего разрешения мы также загружаем онлайн-чат (Crisp) и статистику посещений (Vercel Analytics, Speed Insights).",
    accept: "Принять все",
    reject: "Только необходимые",
    more: "Политика конфиденциальности",
  },
  es: {
    title: "Cookies y tecnologías similares",
    body: "Usamos almacenamiento esencial para que la tienda funcione (carrito, idioma, sesión). Con su permiso también cargamos el chat en vivo (Crisp) y las estadísticas de visitas (Vercel Analytics, Speed Insights).",
    accept: "Aceptar todo",
    reject: "Solo lo esencial",
    more: "Política de privacidad",
  },
};

export default function CookieConsent() {
  const { lang } = useI18n();
  const [choice, setChoice] = useState<Choice | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === "all" || saved === "necessary") {
        setChoice(saved);
      } else {
        setOpen(true);
      }
    } catch {
      setOpen(true);
    }

    const reopen = () => setOpen(true);
    window.addEventListener("nyxavor-cookie-settings", reopen);
    return () => window.removeEventListener("nyxavor-cookie-settings", reopen);
  }, []);

  const choose = (c: Choice) => {
    const hadAll = choice === "all";
    try {
      localStorage.setItem(KEY, c);
    } catch {}
    setChoice(c);
    setOpen(false);
    // თანხმობის გაუქმებისას გვერდი თავიდან იტვირთება, რომ ჩატი და ანალიტიკა გაქრეს
    if (hadAll && c === "necessary") {
      window.location.reload();
    }
  };

  const text = TEXT[lang] || TEXT.en;

  return (
    <>
      {choice === "all" && (
        <>
          <Analytics />
          <SpeedInsights />
          <Script id="crisp-widget" strategy="afterInteractive">
            {`
              window.$crisp=[];
              window.CRISP_WEBSITE_ID="e724fa4f-4de8-4f02-a148-a1b276d5de18";
              // ტელეფონზე ბუშტი ქვედა მენიუს ფარავს, ამიტომ იმალება.
              // ჩატი იხსნება ფუტერიდან ან პარამეტრებიდან "დახმარებაზე" დაჭერით.
              window.CRISP_READY_TRIGGER = function () {
                var isMobile = function () {
                  return window.matchMedia("(max-width: 767px)").matches;
                };
                if (isMobile()) {
                  window.$crisp.push(["do", "chat:hide"]);
                }
                window.$crisp.push(["on", "chat:closed", function () {
                  if (isMobile()) {
                    window.$crisp.push(["do", "chat:hide"]);
                  }
                }]);
              };
              (function(){
                var d=document;
                var s=d.createElement("script");
                s.src="https://client.crisp.chat/l.js";
                s.async=1;
                d.getElementsByTagName("head")[0].appendChild(s);
              })();
            `}
          </Script>
        </>
      )}

      {open && (
        <div
          role="dialog"
          aria-label={text.title}
          className="fixed inset-x-3 bottom-20 z-[70] mx-auto max-w-2xl rounded-2xl border border-gray-700 bg-[#121214] p-4 text-white shadow-2xl md:bottom-4"
        >
          <p className="text-sm font-bold">{text.title}</p>
          <p className="mt-1 text-xs text-gray-300">
            {text.body}{" "}
            <Link
              href="/info/privacy"
              className="underline text-pink-400 hover:text-pink-300"
            >
              {text.more}
            </Link>
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              onClick={() => choose("necessary")}
              className="rounded-full border border-gray-600 bg-gray-800 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-700 transition"
            >
              {text.reject}
            </button>
            <button
              onClick={() => choose("all")}
              className="rounded-full border border-gray-600 bg-gray-800 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-700 transition"
            >
              {text.accept}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
