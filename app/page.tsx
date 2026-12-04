"use client";

import Link from "next/link";
import {
  Zap,
  TrendingUp,
  Truck,
  RefreshCw,
  Mail,
  ArrowRight,
} from "lucide-react";
import { products, CATEGORIES } from "@/data/products";
import * as homeDict from "@/i18n/homeDictionary";
import ProductCard from "@/components/ProductCard";
import { useI18n } from "@/context/I18nContext";

const pageTranslations: Record<string, Record<string, string>> = {
  en: {
    exclusive: "New store",
    heroTitle: "Trending products, all in one place",
    heroSub: "Browse our selection and order online.",
    shopNow: "Browse the shop",
    categories: "Shop by category",
    trustDelivery: "Delivery 8–50 days",
    trustDeliverySub: "Shipped from partner warehouses",
    trustReturns: "14-day returns",
    trustReturnsSub: "For unused items in original packaging",
    trustSupport: "Email support",
    trustSupportSub: "We aim to reply within 2 business days",
    sale: "Sale",
    saleSub: "Current discounts",
    popular: "Popular Products",
  },
  ka: {
    exclusive: "ახალი მაღაზია",
    heroTitle: "ტრენდული პროდუქცია ერთ სივრცეში",
    heroSub: "გაეცანი ჩვენს არჩევანს და შეუკვეთე ონლაინ.",
    shopNow: "მაღაზიაში გადასვლა",
    categories: "კატეგორიები",
    trustDelivery: "მიწოდება 8-50 დღე",
    trustDeliverySub: "იგზავნება პარტნიორი საწყობებიდან",
    trustReturns: "14 დღიანი დაბრუნება",
    trustReturnsSub: "გამოუყენებელ ნივთზე, ორიგინალ შეფუთვაში",
    trustSupport: "მხარდაჭერა ელფოსტით",
    trustSupportSub: "ვცდილობთ 2 სამუშაო დღეში გიპასუხოთ",
    sale: "ფასდაკლებები",
    saleSub: "მიმდინარე ფასდაკლებები",
    popular: "პოპულარული პროდუქტები",
  },
  ru: {
    exclusive: "Новый магазин",
    heroTitle: "Трендовые товары в одном месте",
    heroSub: "Выбирайте товары и заказывайте онлайн.",
    shopNow: "Перейти в магазин",
    categories: "Категории",
    trustDelivery: "Доставка 8–50 дней",
    trustDeliverySub: "Отправка со складов партнёров",
    trustReturns: "Возврат 14 дней",
    trustReturnsSub: "Для неиспользованных товаров в оригинальной упаковке",
    trustSupport: "Поддержка по email",
    trustSupportSub: "Стараемся ответить в течение 2 рабочих дней",
    sale: "Скидки",
    saleSub: "Текущие скидки",
    popular: "Популярные товары",
  },
  de: {
    exclusive: "Neuer Shop",
    heroTitle: "Trendprodukte an einem Ort",
    heroSub: "Entdecken Sie unsere Auswahl und bestellen Sie online.",
    shopNow: "Zum Shop",
    categories: "Kategorien",
    trustDelivery: "Lieferung 8–50 Tage",
    trustDeliverySub: "Versand aus Partnerlagern",
    trustReturns: "14 Tage Rückgabe",
    trustReturnsSub: "Für unbenutzte Artikel in Originalverpackung",
    trustSupport: "Support per E-Mail",
    trustSupportSub: "Wir antworten in der Regel innerhalb von 2 Werktagen",
    sale: "Angebote",
    saleSub: "Aktuelle Rabatte",
    popular: "Beliebte Produkte",
  },
  es: {
    exclusive: "Tienda nueva",
    heroTitle: "Productos de moda en un solo lugar",
    heroSub: "Explora nuestra selección y compra online.",
    shopNow: "Ir a la tienda",
    categories: "Categorías",
    trustDelivery: "Entrega en 8–50 días",
    trustDeliverySub: "Envío desde almacenes asociados",
    trustReturns: "Devoluciones en 14 días",
    trustReturnsSub: "Para artículos sin usar en su embalaje original",
    trustSupport: "Soporte por correo",
    trustSupportSub: "Intentamos responder en 2 días hábiles",
    sale: "Ofertas",
    saleSub: "Descuentos actuales",
    popular: "Productos populares",
  },
  fr: {
    exclusive: "Nouvelle boutique",
    heroTitle: "Des produits tendance au même endroit",
    heroSub: "Découvrez notre sélection et commandez en ligne.",
    shopNow: "Voir la boutique",
    categories: "Catégories",
    trustDelivery: "Livraison 8 à 50 jours",
    trustDeliverySub: "Expédié depuis des entrepôts partenaires",
    trustReturns: "Retours sous 14 jours",
    trustReturnsSub:
      "Pour les articles non utilisés, dans leur emballage d'origine",
    trustSupport: "Assistance par e-mail",
    trustSupportSub: "Nous répondons en général sous 2 jours ouvrables",
    sale: "Promotions",
    saleSub: "Remises en cours",
    popular: "Produits populaires",
  },
  ar: {
    exclusive: "متجر جديد",
    heroTitle: "منتجات رائجة في مكان واحد",
    heroSub: "تصفح مجموعتنا واطلب عبر الإنترنت.",
    shopNow: "تصفح المتجر",
    categories: "التصنيفات",
    trustDelivery: "التوصيل من 8 إلى 50 يومًا",
    trustDeliverySub: "الشحن من مستودعات الشركاء",
    trustReturns: "إرجاع خلال 14 يومًا",
    trustReturnsSub: "للمنتجات غير المستخدمة في عبوتها الأصلية",
    trustSupport: "الدعم عبر البريد",
    trustSupportSub: "نسعى للرد خلال يومي عمل",
    sale: "العروض",
    saleSub: "الخصومات الحالية",
    popular: "المنتجات الأكثر شعبية",
  },
};

// თითო კატეგორიას თავისი ემოჯი
const CATEGORY_EMOJI: Record<string, string> = {
  electronics: "🎧",
  home: "🏠",
  beauty: "💄",
  fashion: "👕",
  sports: "⚽",
  kids: "🧸",
  pets: "🐾",
  auto: "🚗",
};

export default function HomePage() {
  const { lang } = useI18n() as any;
  const t = pageTranslations[lang] || pageTranslations.en;

  const catNames: Record<string, string> =
    (homeDict as any).categoryNames?.[lang] ||
    (homeDict as any).categoryNames?.en ||
    {};

  // ფასდაკლება მხოლოდ მაშინ, როცა რეალური ძველი ფასი მეტია მიმდინარეზე
  const isOnSale = (p: any) =>
    typeof p.oldPrice === "number" &&
    typeof p.price === "number" &&
    p.oldPrice > p.price;

  const allProducts = products || [];
  const flashSaleProducts = allProducts.filter((p: any) => isOnSale(p));
  const featuredProducts = allProducts.filter((p: any) => !isOnSale(p));

  // მხოლოდ იმ კატეგორიებს ვაჩვენებთ, რომლებშიც პროდუქტი რეალურად არის
  const usedCategories = (CATEGORIES as string[]).filter((c) =>
    allProducts.some((p: any) => p.category === c),
  );

  const trust = [
    { Icon: Truck, title: t.trustDelivery, sub: t.trustDeliverySub },
    { Icon: RefreshCw, title: t.trustReturns, sub: t.trustReturnsSub },
    { Icon: Mail, title: t.trustSupport, sub: t.trustSupportSub },
  ];

  return (
    <div
      className="min-h-screen pb-24 transition-colors duration-300"
      style={{ backgroundColor: "var(--page)", color: "var(--text)" }}
    >
      {/* 1. Hero Section */}
      <section className="p-4 max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-orange-600 to-amber-500 p-6 sm:p-10 text-white shadow-lg">
          <div className="relative z-10 max-w-lg">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur-md text-white">
              <Zap className="h-3.5 w-3.5 text-yellow-300 fill-yellow-300" />
              {t.exclusive}
            </span>
            <h1 className="mt-3 text-2xl font-black sm:text-4xl text-white">
              {t.heroTitle}
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-orange-100">
              {t.heroSub}
            </p>
            <Link
              href="/catalog"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-orange-600 shadow-md transition hover:bg-orange-50 active:scale-[0.98]"
            >
              {t.shopNow}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. კატეგორიები */}
      {usedCategories.length > 0 && (
        <section className="px-4 max-w-7xl mx-auto mt-2">
          <h2
            className="text-lg font-bold mb-3"
            style={{ color: "var(--text)" }}
          >
            {t.categories}
          </h2>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none snap-x">
            {usedCategories.map((cat) => (
              <Link
                key={cat}
                href={`/catalog?cat=${cat}`}
                className="snap-start shrink-0 flex w-24 flex-col items-center gap-2 rounded-2xl border p-3 text-center transition hover:shadow-md hover:border-orange-500 active:scale-[0.98]"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--line)",
                }}
              >
                <span className="text-3xl" aria-hidden="true">
                  {CATEGORY_EMOJI[cat] || "📦"}
                </span>
                <span
                  className="text-[11px] font-bold leading-tight"
                  style={{ color: "var(--text)" }}
                >
                  {catNames[cat] || cat}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 3. პატიოსანი უპირატესობები */}
      <section className="px-4 max-w-7xl mx-auto mt-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {trust.map(({ Icon, title, sub }) => (
            <div
              key={title}
              className="flex items-center gap-3 rounded-2xl border p-3"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--line)",
              }}
            >
              <div className="rounded-xl bg-orange-500/10 p-2.5 text-orange-500">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p
                  className="text-sm font-bold"
                  style={{ color: "var(--text)" }}
                >
                  {title}
                </p>
                <p className="text-xs" style={{ color: "var(--muted-2)" }}>
                  {sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Sale (მხოლოდ რეალური ფასდაკლებები) */}
      {flashSaleProducts.length > 0 && (
        <section className="px-4 max-w-7xl mx-auto my-4">
          <div className="mb-3 flex items-center gap-2">
            <div className="p-2 rounded-xl bg-orange-500 text-white shadow-md shadow-orange-500/20">
              <Zap className="h-5 w-5 fill-white" />
            </div>
            <div>
              <h2
                className="text-lg font-bold"
                style={{ color: "var(--text)" }}
              >
                {t.sale}
              </h2>
              <p className="text-xs" style={{ color: "var(--muted-2)" }}>
                {t.saleSub}
              </p>
            </div>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none snap-x">
            {flashSaleProducts.map((product: any, index: number) => (
              <div
                key={product.id || product.slug || index}
                className="min-w-[170px] sm:min-w-[210px] snap-start"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. Main Product Grid */}
      <section className="px-4 max-w-7xl mx-auto mt-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-orange-500" />
            <h2 className="text-lg font-bold" style={{ color: "var(--text)" }}>
              {t.popular}
            </h2>
          </div>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-1 text-xs font-bold text-orange-500 hover:underline"
          >
            {t.shopNow}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
          {featuredProducts.map((product: any, index: number) => (
            <ProductCard
              key={product.id || product.slug || index}
              product={product}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
