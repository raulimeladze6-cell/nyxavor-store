"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Zap, TrendingUp, Star } from "lucide-react";
import { products } from "@/data/products";
import AddToCartButton from "@/components/AddToCartButton";

const RATES: Record<string, { rate: number; symbol: string }> = {
  GEL: { rate: 1, symbol: "₾" },
  USD: { rate: 0.37, symbol: "$" },
  EUR: { rate: 0.34, symbol: "€" },
  GBP: { rate: 0.29, symbol: "£" },
  TRY: { rate: 12.8, symbol: "₺" },
  AED: { rate: 1.36, symbol: "AED " },
  JPY: { rate: 55.2, symbol: "¥" },
  CNY: { rate: 2.68, symbol: "¥" },
  UAH: { rate: 15.3, symbol: "₴" },
  PLN: { rate: 1.48, symbol: "zł" },
};

const pageTranslations: Record<string, Record<string, string>> = {
  ka: {
    exclusive: "ახალი მაღაზია",
    heroTitle: "ტრენდული პროდუქცია ერთ სივრცეში",
    heroSub: "გაეცანი ჩვენს არჩევანს და შეუკვეთე ონლაინ.",
    sale: "ფასდაკლებები",
    saleSub: "მიმდინარე ფასდაკლებები",
    popular: "პოპულარული პროდუქტები",
    noImg: "სურათი არ არის",
  },
  en: {
    exclusive: "New store",
    heroTitle: "Trending products, all in one place",
    heroSub: "Browse our selection and order online.",
    sale: "Sale",
    saleSub: "Current discounts",
    popular: "Popular Products",
    noImg: "No Image",
  },
  de: {
    exclusive: "Neuer Shop",
    heroTitle: "Trendprodukte an einem Ort",
    heroSub: "Entdecken Sie unsere Auswahl und bestellen Sie online.",
    sale: "Angebote",
    saleSub: "Aktuelle Rabatte",
    popular: "Beliebte Produkte",
    noImg: "Kein Bild",
  },
  ar: {
    exclusive: "متجر جديد",
    heroTitle: "منتجات رائجة في مكان واحد",
    heroSub: "تصفح مجموعتنا واطلب عبر الإنترنت.",
    sale: "العروض",
    saleSub: "الخصومات الحالية",
    popular: "المنتجات الأكثر شعبية",
    noImg: "لا توجد صورة",
  },
};

export default function HomePage() {
  const [currency, setCurrency] = useState("GEL");
  const [lang, setLang] = useState("ka");

  useEffect(() => {
    const syncSettings = () => {
      const savedCurr = localStorage.getItem("nyxavor-currency") || "GEL";
      const savedLang = localStorage.getItem("nyxavor-lang") || "ka";
      setCurrency(savedCurr);
      setLang(savedLang);
    };

    syncSettings();
    window.addEventListener("storage", syncSettings);
    const interval = setInterval(syncSettings, 400);

    return () => {
      window.removeEventListener("storage", syncSettings);
      clearInterval(interval);
    };
  }, []);

  const currInfo = RATES[currency] || RATES.GEL;
  const t = pageTranslations[lang] || pageTranslations.ka;

  const formatPrice = (priceInGel: number) => {
    const converted = priceInGel * currInfo.rate;
    return `${currInfo.symbol}${converted.toFixed(2)}`;
  };

  const getTitle = (title: any) => {
    if (typeof title === "string") return title;
    if (typeof title === "object" && title !== null) {
      return (
        title[lang] ||
        title.ka ||
        title.en ||
        Object.values(title)[0] ||
        "Product"
      );
    }
    return "Product";
  };

  // ფასდაკლება მხოლოდ მაშინ, როცა რეალური ძველი ფასი მეტია მიმდინარეზე
  const isOnSale = (p: any) =>
    typeof p.oldPrice === "number" &&
    typeof p.price === "number" &&
    p.oldPrice > p.price;

  const discountPercent = (p: any) =>
    Math.round((1 - p.price / p.oldPrice) * 100);

  // შეფასებები მხოლოდ მაშინ, როცა რეალური მონაცემი არსებობს
  const hasRealReviews = (p: any) =>
    typeof p.rating === "number" &&
    typeof p.reviewsCount === "number" &&
    p.reviewsCount > 0;

  const allProducts = products || [];
  const flashSaleProducts = allProducts.filter((p: any) => isOnSale(p));
  const featuredProducts = allProducts.filter((p: any) => !isOnSale(p));

  return (
    <div
      className="min-h-screen pb-24 transition-colors duration-300"
      style={{ backgroundColor: "var(--page)", color: "var(--text)" }}
    >
      {/* 1. Hero Section */}
      <section className="p-4 max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-orange-600 to-amber-500 p-6 text-white shadow-lg">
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
          </div>
        </div>
      </section>

      {/* 2. Sale (მხოლოდ რეალური ფასდაკლებები) */}
      {flashSaleProducts.length > 0 && (
        <section className="px-4 max-w-7xl mx-auto my-4">
          <div
            className="rounded-2xl p-4 border shadow-sm transition-colors"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--line)",
            }}
          >
            <div
              className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b"
              style={{ borderColor: "var(--line)" }}
            >
              <div className="flex items-center gap-2">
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
            </div>

            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none snap-x">
              {flashSaleProducts.map((product: any, index: number) => {
                const imgUrl = Array.isArray(product.images)
                  ? product.images[0]
                  : product.image || "";
                const title = getTitle(product.title || product.name);

                return (
                  <div
                    key={product.id || product.slug || index}
                    className="min-w-[160px] sm:min-w-[200px] snap-start rounded-xl p-3 border relative flex flex-col justify-between shadow-xs transition-colors"
                    style={{
                      backgroundColor: "var(--surface-2)",
                      borderColor: "var(--line)",
                    }}
                  >
                    <span className="absolute top-2 left-2 z-10 rounded-md bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                      -{discountPercent(product)}%
                    </span>

                    <Link
                      href={`/product/${product.slug || product.id}`}
                      className="block group"
                    >
                      <div
                        className="relative aspect-square w-full overflow-hidden rounded-lg mb-2 flex items-center justify-center"
                        style={{ backgroundColor: "var(--surface)" }}
                      >
                        {imgUrl ? (
                          <img
                            src={imgUrl}
                            alt={title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <span
                            className="text-xs"
                            style={{ color: "var(--muted-2)" }}
                          >
                            {t.noImg}
                          </span>
                        )}
                      </div>
                      <h3
                        className="text-xs font-semibold line-clamp-2"
                        style={{ color: "var(--text)" }}
                      >
                        {title}
                      </h3>
                    </Link>

                    <div className="mt-2">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-sm font-extrabold text-orange-600 dark:text-orange-400">
                          {formatPrice(product.price)}
                        </span>
                        <span
                          className="text-[11px] line-through"
                          style={{ color: "var(--muted-2)" }}
                        >
                          {formatPrice(product.oldPrice)}
                        </span>
                      </div>
                      <div className="mt-2">
                        <AddToCartButton product={product} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 3. Main Product Grid */}
      <section className="px-4 max-w-7xl mx-auto mt-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-orange-500" />
            <h2 className="text-lg font-bold" style={{ color: "var(--text)" }}>
              {t.popular}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
          {featuredProducts.map((product: any, index: number) => {
            const imgUrl = Array.isArray(product.images)
              ? product.images[0]
              : product.image || "";
            const title = getTitle(product.title || product.name);

            return (
              <div
                key={product.id || product.slug || index}
                className="group flex flex-col justify-between rounded-2xl p-3 border shadow-sm hover:shadow-md transition-all"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--line)",
                }}
              >
                <div>
                  <Link
                    href={`/product/${product.slug || product.id}`}
                    className="block"
                  >
                    <div
                      className="relative aspect-square w-full overflow-hidden rounded-xl mb-2 flex items-center justify-center"
                      style={{ backgroundColor: "var(--surface-2)" }}
                    >
                      {imgUrl ? (
                        <img
                          src={imgUrl}
                          alt={title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <span
                          className="text-xs"
                          style={{ color: "var(--muted-2)" }}
                        >
                          {t.noImg}
                        </span>
                      )}
                    </div>
                    <h3
                      className="text-xs sm:text-sm font-medium line-clamp-2 mb-1"
                      style={{ color: "var(--text)" }}
                    >
                      {title}
                    </h3>
                  </Link>

                  {hasRealReviews(product) && (
                    <div className="flex items-center gap-1 mb-2">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      <span
                        className="text-[11px] font-semibold"
                        style={{ color: "var(--muted)" }}
                      >
                        {product.rating}
                      </span>
                      <span
                        className="text-[10px]"
                        style={{ color: "var(--muted-2)" }}
                      >
                        ({product.reviewsCount})
                      </span>
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex items-baseline gap-1.5 mb-2">
                    <span
                      className="text-base font-extrabold"
                      style={{ color: "var(--text)" }}
                    >
                      {formatPrice(product.price)}
                    </span>
                  </div>
                  <AddToCartButton product={product} />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
