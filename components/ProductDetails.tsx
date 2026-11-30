"use client";

import { useState } from "react";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { useI18n } from "@/context/I18nContext";
import { siteText } from "@/i18n/siteDictionary";
import * as homeDict from "@/i18n/homeDictionary";
import {
  Heart,
  ShoppingBag,
  ShieldCheck,
  Truck,
  RefreshCw,
  Check,
} from "lucide-react";

const ADDED: Record<string, string> = {
  en: "Added to cart!",
  ka: "დაემატა კალათაში!",
  ru: "Добавлено в корзину!",
  de: "Zum Warenkorb hinzugefügt!",
  es: "¡Añadido al carrito!",
  fr: "Ajouté au panier !",
  ar: "تمت الإضافة إلى السلة!",
};

export default function ProductDetails({ product }: { product: any }) {
  const { addItem } = useCart() as any;
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { lang, money } = useI18n() as any;
  const [added, setAdded] = useState(false);

  const inWishlist = isInWishlist(product.slug);

  // ტექსტი ლექსიკონიდან (თუ ენაზე არ არის, ინგლისური)
  const dict: any = (siteText as any)[lang] || siteText.en;
  const tx = (key: string): string =>
    dict[key] || (siteText.en as any)[key] || "";

  const getLocalizedText = (field: any) => {
    if (!field) return "";
    if (typeof field === "object") {
      return (
        field[lang] || field.en || field.ka || Object.values(field)[0] || ""
      );
    }
    return field;
  };

  const productName = getLocalizedText(product.name);
  const productDesc = getLocalizedText(product.description);

  // კატეგორიის სახელი ენის მიხედვით (თუ არ არის, სლაგი)
  const categoryLabel =
    (homeDict as any).categoryNames?.[lang]?.[product.category] ||
    product.category ||
    tx("trendingProduct");

  const handleAdd = () => {
    addItem({
      slug: product.slug,
      name: productName,
      price: product.price,
      emoji: product.emoji || "📦",
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* სურათი / ემოჯი */}
        <div
          className="relative w-full h-80 sm:h-[420px] rounded-3xl flex items-center justify-center text-8xl shadow-sm border overflow-hidden group"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--line)",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent pointer-events-none" />

          <span className="transition-transform duration-500 group-hover:scale-110">
            {product.emoji || "📦"}
          </span>

          {/* სურვილების ღილაკი */}
          <button
            onClick={() =>
              toggleWishlist({
                slug: product.slug,
                name: productName,
                price: product.price,
                emoji: product.emoji,
              })
            }
            className="absolute top-4 right-4 p-3 rounded-2xl border transition-all shadow-md hover:scale-110 active:scale-95 backdrop-blur-md"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--line)",
            }}
            aria-label={tx("wishlist")}
            title={tx("wishlist")}
          >
            <Heart
              className={`w-5 h-5 transition-colors ${
                inWishlist
                  ? "text-red-500 fill-red-500"
                  : "text-gray-400 hover:text-red-500"
              }`}
            />
          </button>
        </div>

        {/* პროდუქტის ინფო */}
        <div className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-orange-500/10 text-orange-500">
              {categoryLabel}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black mt-3">
              {productName}
            </h1>
            <p className="text-3xl font-black text-orange-500 mt-2">
              {money(product.price)}
            </p>
          </div>

          <p
            className="text-sm opacity-80 leading-relaxed border-t border-b py-4"
            style={{ borderColor: "var(--line)" }}
          >
            {productDesc}
          </p>

          {/* ღილაკი */}
          <button
            onClick={handleAdd}
            className={`w-full py-4 rounded-2xl text-white font-bold text-sm flex items-center justify-center gap-2 transition shadow-lg active:scale-[0.98] ${
              added
                ? "bg-green-600 shadow-green-600/20"
                : "bg-orange-500 hover:bg-orange-600 shadow-orange-500/20"
            }`}
          >
            {added ? (
              <>
                <Check className="w-5 h-5" />
                {ADDED[lang] || ADDED.en}
              </>
            ) : (
              <>
                <ShoppingBag className="w-5 h-5" />
                {tx("addToCart")}
              </>
            )}
          </button>

          {/* ინფორმაცია */}
          <div className="grid grid-cols-3 gap-3 pt-4 text-center">
            <div
              className="p-3 rounded-2xl border space-y-1"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--line)",
              }}
            >
              <Truck className="w-5 h-5 mx-auto text-orange-500" />
              <span className="text-[10px] font-bold opacity-80 block">
                {tx("fastDelivery")}
              </span>
            </div>
            <div
              className="p-3 rounded-2xl border space-y-1"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--line)",
              }}
            >
              <ShieldCheck className="w-5 h-5 mx-auto text-orange-500" />
              <span className="text-[10px] font-bold opacity-80 block">
                {tx("guarantee")}
              </span>
            </div>
            <div
              className="p-3 rounded-2xl border space-y-1"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--line)",
              }}
            >
              <RefreshCw className="w-5 h-5 mx-auto text-orange-500" />
              <span className="text-[10px] font-bold opacity-80 block">
                {tx("returnsInfo")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
