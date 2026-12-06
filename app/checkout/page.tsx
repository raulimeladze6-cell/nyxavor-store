"use client";

import { useEffect, useState, FormEvent } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useI18n } from "@/context/I18nContext";
import { useAuth } from "@/context/AuthContext";
import { products } from "@/data/products";
import { SITE } from "@/data/site";
import { createClient } from "@/utils/supabase/client";

const COUNTRY_CODES = [
  "US",
  "CA",
  "GB",
  "IE",
  "DE",
  "FR",
  "ES",
  "IT",
  "NL",
  "BE",
  "AT",
  "CH",
  "SE",
  "NO",
  "DK",
  "FI",
  "PL",
  "CZ",
  "PT",
  "GR",
  "RO",
  "BG",
  "HU",
  "EE",
  "LV",
  "LT",
  "UA",
  "GE",
  "AM",
  "AZ",
  "KZ",
  "TR",
  "AE",
  "SA",
  "IL",
  "JP",
  "KR",
  "CN",
  "IN",
  "AU",
  "NZ",
  "BR",
  "MX",
];

const PHONE_CODES = [
  { code: "+1", country: "United States / Canada", flag: "🇺🇸" },
  { code: "+44", country: "United Kingdom", flag: "🇬🇧" },
  { code: "+49", country: "Germany", flag: "🇩🇪" },
  { code: "+33", country: "France", flag: "🇫🇷" },
  { code: "+34", country: "Spain", flag: "🇪🇸" },
  { code: "+39", country: "Italy", flag: "🇮🇹" },
  { code: "+31", country: "Netherlands", flag: "🇳🇱" },
  { code: "+32", country: "Belgium", flag: "🇧🇪" },
  { code: "+41", country: "Switzerland", flag: "🇨🇭" },
  { code: "+43", country: "Austria", flag: "🇦🇹" },
  { code: "+46", country: "Sweden", flag: "🇸🇪" },
  { code: "+47", country: "Norway", flag: "🇳🇴" },
  { code: "+45", country: "Denmark", flag: "🇩🇰" },
  { code: "+358", country: "Finland", flag: "🇫🇮" },
  { code: "+48", country: "Poland", flag: "🇵🇱" },
  { code: "+420", country: "Czech Republic", flag: "🇨🇿" },
  { code: "+351", country: "Portugal", flag: "🇵🇹" },
  { code: "+30", country: "Greece", flag: "🇬🇷" },
  { code: "+36", country: "Hungary", flag: "🇭🇺" },
  { code: "+372", country: "Estonia", flag: "🇪🇪" },
  { code: "+371", country: "Latvia", flag: "🇱🇻" },
  { code: "+370", country: "Lithuania", flag: "🇱🇹" },
  { code: "+90", country: "Turkey", flag: "🇹🇷" },
  { code: "+971", country: "United Arab Emirates", flag: "🇦🇪" },
  { code: "+966", country: "Saudi Arabia", flag: "🇸🇦" },
  { code: "+972", country: "Israel", flag: "🇮🇱" },
  { code: "+81", country: "Japan", flag: "🇯🇵" },
  { code: "+82", country: "South Korea", flag: "🇰🇷" },
  { code: "+86", country: "China", flag: "🇨🇳" },
  { code: "+91", country: "India", flag: "🇮🇳" },
  { code: "+61", country: "Australia", flag: "🇦🇺" },
  { code: "+64", country: "New Zealand", flag: "🇳🇿" },
  { code: "+55", country: "Brazil", flag: "🇧🇷" },
  { code: "+52", country: "Mexico", flag: "🇲🇽" },
  { code: "+995", country: "Georgia", flag: "🇬🇪" },
  { code: "+380", country: "Ukraine", flag: "🇺🇦" },
  { code: "+7", country: "Kazakhstan", flag: "🇰🇿" },
];

// წესებზე თანხმობის ტექსტი ენის მიხედვით
const CONSENT: Record<
  string,
  { pre: string; terms: string; mid: string; privacy: string; post: string }
> = {
  en: {
    pre: "I agree to the ",
    terms: "Terms of Service",
    mid: " and ",
    privacy: "Privacy Policy",
    post: ".",
  },
  ka: {
    pre: "ვეთანხმები ",
    terms: "გამოყენების წესებს",
    mid: " და ",
    privacy: "კონფიდენციალურობის პოლიტიკას",
    post: ".",
  },
  ru: {
    pre: "Я принимаю ",
    terms: "Условия использования",
    mid: " и ",
    privacy: "Политику конфиденциальности",
    post: ".",
  },
  de: {
    pre: "Ich stimme den ",
    terms: "Nutzungsbedingungen",
    mid: " und der ",
    privacy: "Datenschutzerklärung",
    post: " zu.",
  },
  es: {
    pre: "Acepto los ",
    terms: "Términos de servicio",
    mid: " y la ",
    privacy: "Política de privacidad",
    post: ".",
  },
  fr: {
    pre: "J'accepte les ",
    terms: "Conditions d'utilisation",
    mid: " et la ",
    privacy: "Politique de confidentialité",
    post: ".",
  },
  ar: {
    pre: "أوافق على ",
    terms: "شروط الخدمة",
    mid: " و",
    privacy: "سياسة الخصوصية",
    post: ".",
  },
};

// მიწოდების პატიოსანი ვადა (ემთხვევა მიწოდების პოლიტიკას)
const DELIVERY: Record<string, string> = {
  en: "Delivery takes about 8 to 50 days. Products ship from partner warehouses, and these are estimates, not guaranteed dates.",
  ka: "მიწოდებას სჭირდება დაახლოებით 8-დან 50 დღემდე. პროდუქტი იგზავნება პარტნიორი საწყობებიდან და ვადები სავარაუდოა, გარანტირებული არ არის.",
  de: "Die Lieferung dauert etwa 8 bis 50 Tage. Die Produkte werden aus Partnerlagern versendet; die Angaben sind Schätzungen, keine garantierten Termine.",
  fr: "La livraison prend environ 8 à 50 jours. Les produits sont expédiés depuis des entrepôts partenaires ; ces délais sont des estimations, non garanties.",
  ru: "Доставка занимает примерно от 8 до 50 дней. Товары отправляются со складов партнёров; сроки ориентировочные и не гарантируются.",
  es: "La entrega tarda entre 8 y 50 días aproximadamente. Los productos se envían desde almacenes asociados; los plazos son estimaciones, no fechas garantizadas.",
};

const CURRENCY_NOTE: Record<string, string> = {
  en: "Prices are set in US dollars. Amounts in other currencies are approximate.",
  ka: "ფასები დადგენილია აშშ დოლარში. სხვა ვალუტაში ნაჩვენები თანხა სავარაუდოა.",
  de: "Die Preise sind in US-Dollar festgelegt. Beträge in anderen Währungen sind ungefähre Umrechnungen.",
  fr: "Les prix sont fixés en dollars américains. Les montants dans d'autres devises sont approximatifs.",
  ru: "Цены установлены в долларах США. Суммы в других валютах приблизительные.",
};

const ERROR_TEXT: Record<string, string> = {
  en: "The order could not be sent. Please check your details and try again.",
  ka: "შეკვეთა ვერ გაიგზავნა. შეამოწმეთ მონაცემები და სცადეთ თავიდან.",
  de: "Die Bestellung konnte nicht gesendet werden. Bitte prüfen Sie Ihre Angaben und versuchen Sie es erneut.",
  fr: "La commande n'a pas pu être envoyée. Vérifiez vos informations et réessayez.",
  ru: "Не удалось отправить заказ. Проверьте данные и попробуйте снова.",
};

// შეკვეთის დადასტურების გვერდის ტექსტები
const SUCCESS: Record<
  string,
  {
    summary: string;
    next: string;
    step1: string;
    step2: string;
    step3: string;
    demo: string;
    policy: string;
  }
> = {
  en: {
    summary: "Your order",
    next: "What happens next",
    step1:
      "We review your order and confirm it by email to {email}. The contract is formed when we confirm.",
    step2: "Your items ship from partner warehouses.",
    step3:
      "Delivery usually takes 8 to 50 days. You can follow the status in your account.",
    demo: "This is a demo store: this order will not be fulfilled and nothing was charged.",
    policy: "Shipping Policy",
  },
  ka: {
    summary: "თქვენი შეკვეთა",
    next: "რა მოხდება შემდეგ",
    step1:
      "ჩვენ შეკვეთას გადავხედავთ და დავადასტურებთ ელფოსტით: {email}. ხელშეკრულება დადასტურებისას იდება.",
    step2: "პროდუქტი იგზავნება პარტნიორი საწყობებიდან.",
    step3:
      "მიწოდებას ჩვეულებრივ სჭირდება 8-დან 50 დღემდე. სტატუსს ანგარიშში თვალყურს ადევნებთ.",
    demo: "ეს დემო მაღაზიაა: ეს შეკვეთა არ შესრულდება და თანხა არ ჩამოწერილა.",
    policy: "მიწოდების პოლიტიკა",
  },
  de: {
    summary: "Ihre Bestellung",
    next: "Wie es weitergeht",
    step1:
      "Wir prüfen Ihre Bestellung und bestätigen sie per E-Mail an {email}. Der Vertrag kommt mit unserer Bestätigung zustande.",
    step2: "Ihre Artikel werden aus Partnerlagern versendet.",
    step3:
      "Die Lieferung dauert in der Regel 8 bis 50 Tage. Den Status sehen Sie in Ihrem Konto.",
    demo: "Dies ist ein Demo-Shop: Diese Bestellung wird nicht ausgeführt und es wurde nichts belastet.",
    policy: "Versandkosten",
  },
  fr: {
    summary: "Votre commande",
    next: "La suite",
    step1:
      "Nous examinons votre commande et la confirmons par e-mail à {email}. Le contrat est conclu à notre confirmation.",
    step2: "Vos articles sont expédiés depuis des entrepôts partenaires.",
    step3:
      "La livraison prend généralement 8 à 50 jours. Vous pouvez suivre le statut dans votre compte.",
    demo: "Boutique de démonstration : cette commande ne sera pas exécutée et rien n'a été débité.",
    policy: "Politique de livraison",
  },
  ru: {
    summary: "Ваш заказ",
    next: "Что дальше",
    step1:
      "Мы проверим заказ и подтвердим его по эл. почте на {email}. Договор заключается при нашем подтверждении.",
    step2: "Товары отправляются со складов партнёров.",
    step3:
      "Доставка обычно занимает от 8 до 50 дней. Статус можно отслеживать в аккаунте.",
    demo: "Это демо-магазин: заказ не будет выполнен, деньги не списаны.",
    policy: "Политика доставки",
  },
  es: {
    summary: "Tu pedido",
    next: "Qué ocurre ahora",
    step1:
      "Revisaremos tu pedido y lo confirmaremos por correo a {email}. El contrato se forma cuando lo confirmamos.",
    step2: "Tus artículos se envían desde almacenes asociados.",
    step3:
      "La entrega suele tardar de 8 a 50 días. Puedes seguir el estado en tu cuenta.",
    demo: "Esto es una tienda de demostración: este pedido no se cumplirá y no se ha cobrado nada.",
    policy: "Política de envío",
  },
};

const inputClass =
  "w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-gray-900 dark:text-white focus:border-pink-500 focus:outline-none focus:ring-1 focus:ring-pink-500 transition";

type Status = "idle" | "sending" | "done" | "error";
type PaymentMethod = "card" | "paypal";

type SummaryLine = {
  slug: string;
  name: string;
  emoji: string;
  image: string;
  quantity: number;
  unit: number;
};
type Summary = { lines: SummaryLine[]; total: number; email: string };

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const { t, pick, money, lang, currency } = useI18n();
  const { user } = useAuth();

  const [status, setStatus] = useState<Status>("idle");
  const [orderId, setOrderId] = useState("");
  const [summary, setSummary] = useState<Summary | null>(null);
  const paymentMethod: PaymentMethod = "card";

  const [phonePrefix, setPhonePrefix] = useState("+1");
  const [customPhonePrefix, setCustomPhonePrefix] = useState("");

  const [selectedCountry, setSelectedCountry] = useState("");

  const consent = CONSENT[lang] || CONSENT.en;
  const sx = SUCCESS[lang] || SUCCESS.en;

  const regionNames = new Intl.DisplayNames([lang], { type: "region" });
  const countries = COUNTRY_CODES.map((code) => ({
    code,
    name: regionNames.of(code) ?? code,
  })).sort((a, b) => a.name.localeCompare(b.name, lang));

  // წარმატების გვერდზე გადასვლისას ზემოთ ავდივართ
  useEffect(() => {
    if (status === "done") window.scrollTo({ top: 0 });
  }, [status]);

  if (status === "done") {
    return (
      <main className="mx-auto max-w-2xl px-4 py-10 text-gray-900 dark:text-white">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/20 text-4xl text-emerald-600 dark:text-emerald-400">
            ✓
          </div>
          <h1 className="text-2xl font-bold sm:text-3xl">
            {t("successTitle")}
          </h1>
          <p className="mt-3 text-gray-600 dark:text-gray-300">
            {t("successText")}
          </p>
          {orderId && (
            <p className="mt-4 inline-block rounded-lg border border-gray-300 bg-gray-100 px-4 py-2 text-sm text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300">
              {t("orderNumber")}:{" "}
              <span className="font-mono font-bold text-pink-600 dark:text-pink-400">
                {orderId}
              </span>
            </p>
          )}
        </div>

        {SITE.demo && (
          <p className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm">
            {sx.demo}
          </p>
        )}

        {/* შეკვეთის შეჯამება */}
        {summary && summary.lines.length > 0 && (
          <section
            className="mt-6 rounded-2xl border p-4 shadow-sm sm:p-5"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--line)",
              color: "var(--text)",
            }}
          >
            <h2 className="mb-3 text-lg font-bold">{sx.summary}</h2>
            <ul className="divide-y" style={{ borderColor: "var(--line)" }}>
              {summary.lines.map((l) => (
                <li
                  key={l.slug}
                  className="flex items-center gap-3 py-3"
                  style={{ borderColor: "var(--line)" }}
                >
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg text-2xl"
                    style={{ backgroundColor: "var(--surface-2)" }}
                  >
                    {l.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={l.image}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span aria-hidden="true">{l.emoji}</span>
                    )}
                  </div>
                  <span className="min-w-0 flex-1 text-sm font-medium">
                    {l.name}{" "}
                    <span className="font-bold text-orange-500">
                      × {l.quantity}
                    </span>
                  </span>
                  <span className="shrink-0 text-sm font-semibold">
                    {money(l.unit * l.quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <div
              className="mt-2 flex items-center justify-between border-t pt-3 text-lg font-bold"
              style={{ borderColor: "var(--line)" }}
            >
              <span>{t("total")}</span>
              <span className="text-orange-500">{money(summary.total)}</span>
            </div>
            {currency !== "USD" && (
              <p className="mt-2 text-[11px] opacity-60">
                {CURRENCY_NOTE[lang] || CURRENCY_NOTE.en}
              </p>
            )}
          </section>
        )}

        {/* რა მოხდება შემდეგ */}
        <section
          className="mt-6 rounded-2xl border p-4 shadow-sm sm:p-5"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--line)",
            color: "var(--text)",
          }}
        >
          <h2 className="mb-3 text-lg font-bold">{sx.next}</h2>
          <ol className="space-y-3 text-sm">
            {[
              sx.step1.replace("{email}", summary?.email || ""),
              sx.step2,
              sx.step3,
            ].map((text, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span className="min-w-0 pt-0.5">{text}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-xs opacity-70">
            <Link
              href="/info/shipping"
              className="underline hover:text-orange-500"
            >
              {sx.policy}
            </Link>
          </p>
        </section>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/profile"
            className="rounded-full border border-gray-300 bg-gray-100 px-6 py-3 font-bold text-gray-800 transition hover:bg-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
          >
            {t("account")}
          </Link>
          <Link
            href="/catalog"
            className="rounded-full bg-gradient-to-r from-pink-500 to-orange-500 px-6 py-3 font-bold text-white shadow-lg shadow-pink-500/20 transition hover:opacity-90"
          >
            {t("backToShop")}
          </Link>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center text-gray-900 dark:text-white">
        <p className="text-6xl mb-4">🛒</p>
        <h1 className="text-2xl font-bold">{t("cartEmpty")}</h1>
        <Link
          href="/"
          className="mt-6 inline-block rounded-full bg-gradient-to-r from-pink-500 to-orange-500 px-6 py-3 font-bold text-white shadow-lg"
        >
          {t("backToShop")}
        </Link>
      </main>
    );
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    if (!user) {
      alert(t("loginRequired") || "Please log in to place an order!");
      setStatus("error");
      return;
    }

    setStatus("sending");

    const form = new FormData(e.currentTarget);
    const finalPrefix =
      phonePrefix === "OTHER" ? customPhonePrefix.trim() : phonePrefix;
    const fullPhone = `${finalPrefix} ${form.get("phone")}`;

    try {
      // მომხმარებლის ვინაობას სერვერი ამოწმებს ტოკენით
      const { data: sessionData } = await createClient().auth.getSession();
      const token = sessionData.session?.access_token;
      if (!token) {
        alert(t("loginRequired") || "Please log in to place an order!");
        setStatus("error");
        return;
      }

      const res = await fetch("/api/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          phone: fullPhone,
          country: selectedCountry,
          city: form.get("city"),
          postal: form.get("postal"),
          address: form.get("address"),
          notes: form.get("notes"),
          website: form.get("website"),
          paymentMethod,
          lang,
          currency,
          items: items.map((i) => ({ slug: i.slug, quantity: i.quantity })),
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || "Failed to place order");
      }

      // შეჯამებას ვინახავთ კალათის გასუფთავებამდე.
      // ფასები მიმდინარე კატალოგიდანაა, ისევე როგორც სერვერზე.
      const lines: SummaryLine[] = items.map((i) => {
        const p: any = products.find((pp) => pp.slug === i.slug);
        return {
          slug: i.slug,
          name: p ? pick(p.name) : i.name,
          emoji: p?.emoji || i.emoji || "📦",
          image: (Array.isArray(p?.images) && p.images[0]) || p?.image || "",
          quantity: i.quantity,
          unit: typeof p?.price === "number" ? p.price : i.price,
        };
      });
      setSummary({
        lines,
        total: lines.reduce((s, l) => s + l.unit * l.quantity, 0),
        email: String(form.get("email") ?? ""),
      });

      setOrderId(result.orderId || "OK");
      clearCart();
      setStatus("done");
    } catch (err: any) {
      console.error("--- CHECKOUT ERROR ---", err);
      setStatus("error");
    }
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 text-gray-900 dark:text-white">
      <h1 className="mb-6 text-2xl font-extrabold sm:text-3xl text-pink-600 dark:text-pink-400">
        {t("checkout")}
      </h1>

      <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-3">
        {/* ბოტებისგან დამალული ველი */}
        <input
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <div className="space-y-6 lg:col-span-2">
          {/* Contact Information */}
          <section className="rounded-2xl bg-white dark:bg-gray-800 p-4 shadow-md sm:p-6 border border-gray-200 dark:border-gray-700 transition-colors">
            <h2 className="mb-4 text-lg font-bold text-pink-600 dark:text-pink-400 flex items-center gap-2">
              <span>👤</span> {t("contact")}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium sm:col-span-2 text-gray-700 dark:text-gray-300">
                {t("fullName")}
                <input
                  name="name"
                  required
                  autoComplete="name"
                  defaultValue={user?.email?.split("@")[0] || ""}
                  className={`${inputClass} mt-1`}
                  placeholder="John Doe"
                />
              </label>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                {t("email")}
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  defaultValue={user?.email || ""}
                  className={`${inputClass} mt-1`}
                  placeholder="customer@example.com"
                />
              </label>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                {t("phone")}
                <div className="mt-1 flex flex-col gap-2">
                  <div className="flex gap-2">
                    <select
                      value={phonePrefix}
                      onChange={(e) => setPhonePrefix(e.target.value)}
                      className="rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-2 py-2 text-sm text-gray-900 dark:text-white focus:border-pink-500 focus:outline-none max-w-[130px]"
                    >
                      {PHONE_CODES.map((p) => (
                        <option
                          key={`${p.code}-${p.country}`}
                          value={p.code}
                          className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        >
                          {p.flag} {p.code}
                        </option>
                      ))}
                      <option
                        value="OTHER"
                        className="bg-white dark:bg-gray-800 text-pink-600 dark:text-pink-400 font-semibold"
                      >
                        🌐 Other (+...)
                      </option>
                    </select>

                    {phonePrefix === "OTHER" && (
                      <input
                        type="text"
                        required
                        value={customPhonePrefix}
                        onChange={(e) => setCustomPhonePrefix(e.target.value)}
                        placeholder="+000"
                        aria-label="Phone country code"
                        className={`${inputClass} max-w-[90px]`}
                      />
                    )}

                    <input
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="555 012 345"
                      className={inputClass}
                    />
                  </div>
                </div>
              </label>
            </div>
          </section>

          {/* Shipping Address */}
          <section className="rounded-2xl bg-white dark:bg-gray-800 p-4 shadow-md sm:p-6 border border-gray-200 dark:border-gray-700 transition-colors">
            <h2 className="mb-4 text-lg font-bold text-pink-600 dark:text-pink-400 flex items-center gap-2">
              <span>📍</span> {t("shippingAddress")}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium sm:col-span-2 text-gray-700 dark:text-gray-300">
                {t("country")}
                <select
                  name="country"
                  required
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  autoComplete="country"
                  className={`${inputClass} mt-1`}
                >
                  <option
                    value=""
                    disabled
                    className="bg-white dark:bg-gray-800 text-gray-500"
                  >
                    {t("selectCountry")}
                  </option>
                  {countries.map((c) => (
                    <option
                      key={c.code}
                      value={c.name}
                      className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    >
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                {t("city")}
                <input
                  name="city"
                  required
                  autoComplete="address-level2"
                  className={`${inputClass} mt-1`}
                  placeholder="City"
                />
              </label>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                {t("postalCode")}
                <input
                  name="postal"
                  required
                  autoComplete="postal-code"
                  className={`${inputClass} mt-1`}
                  placeholder="ZIP / Postal Code"
                />
              </label>
              <label className="block text-sm font-medium sm:col-span-2 text-gray-700 dark:text-gray-300">
                {t("address")}
                <input
                  name="address"
                  required
                  placeholder="Street address, apartment, suite, etc."
                  autoComplete="street-address"
                  className={`${inputClass} mt-1`}
                />
              </label>
            </div>
          </section>
        </div>

        {/* Order Summary */}
        <aside className="h-fit rounded-2xl bg-white dark:bg-gray-800 p-4 shadow-md sm:p-6 border border-gray-200 dark:border-gray-700 sticky top-4 transition-colors">
          <h2 className="mb-4 text-lg font-bold text-pink-600 dark:text-pink-400">
            {t("orderSummary")}
          </h2>
          <ul className="divide-y divide-gray-200 dark:divide-gray-700 text-sm max-h-60 overflow-y-auto pr-1">
            {items.map((item) => {
              const product = products.find((p) => p.slug === item.slug);
              const name = product ? pick(product.name) : item.name;
              return (
                <li key={item.slug} className="flex items-center gap-3 py-3">
                  <span className="text-2xl">{item.emoji}</span>
                  <span className="min-w-0 flex-1 text-gray-800 dark:text-gray-200">
                    {name}{" "}
                    <span className="text-gray-500 dark:text-gray-400">
                      × {item.quantity}
                    </span>
                  </span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {money(item.price * item.quantity)}
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 flex items-center justify-between border-t border-gray-200 dark:border-gray-700 pt-4 text-lg font-bold">
            <span className="text-gray-800 dark:text-gray-200">
              {t("total")}
            </span>
            <span className="text-pink-600 dark:text-pink-400">
              {money(totalPrice)}
            </span>
          </div>

          {currency !== "USD" && (
            <p className="mt-2 text-[11px] text-gray-500 dark:text-gray-400">
              {CURRENCY_NOTE[lang] || CURRENCY_NOTE.en}
            </p>
          )}

          {/* მიწოდების პატიოსანი ვადა */}
          <p className="mt-4 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-gray-800 dark:text-gray-200">
            {DELIVERY[lang] || DELIVERY.en}{" "}
            <Link
              href="/info/shipping"
              target="_blank"
              className="underline hover:text-pink-600"
            >
              {lang === "ka" ? "მიწოდების პოლიტიკა" : "Shipping Policy"}
            </Link>
          </p>

          {/* თანხმობა წესებზე */}
          <label className="mt-4 flex items-start gap-2 text-xs text-gray-700 dark:text-gray-300">
            <input
              type="checkbox"
              name="consent"
              required
              className="mt-0.5 h-4 w-4 shrink-0 accent-pink-600"
            />
            <span>
              {consent.pre}
              <Link
                href="/info/terms"
                target="_blank"
                className="underline hover:text-pink-600"
              >
                {consent.terms}
              </Link>
              {consent.mid}
              <Link
                href="/info/privacy"
                target="_blank"
                className="underline hover:text-pink-600"
              >
                {consent.privacy}
              </Link>
              {consent.post}
            </span>
          </label>

          {status === "error" && (
            <p className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-600 dark:text-red-400">
              {ERROR_TEXT[lang] || ERROR_TEXT.en}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 px-6 py-3.5 font-bold text-white shadow-lg transition hover:opacity-95 disabled:opacity-60"
          >
            {status === "sending" ? (
              <span>{t("sending")}</span>
            ) : (
              <span>{t("placeOrder")}</span>
            )}
          </button>
        </aside>
      </form>
    </main>
  );
}
