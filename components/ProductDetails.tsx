"use client";

import { useState } from "react";
import Link from "next/link";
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

// პატიოსანი ინფორმაცია, რომელიც ემთხვევა მიწოდებისა და დაბრუნების პოლიტიკას
const INFO: Record<
  string,
  {
    delivery: string;
    defect: string;
    returns: string;
    notice: string;
    policy: string;
  }
> = {
  en: {
    delivery: "Delivery 8–50 days",
    defect: "Defective items replaced or refunded",
    returns: "14-day returns",
    notice:
      "Products ship from partner warehouses. Delivery usually takes 8 to 50 days; these are estimates, not guaranteed dates.",
    policy: "Shipping Policy",
  },
  ka: {
    delivery: "მიწოდება 8-50 დღე",
    defect: "ხარვეზიანი ნივთი იცვლება ან თანხა გიბრუნდებათ",
    returns: "14 დღიანი დაბრუნება",
    notice:
      "პროდუქტი იგზავნება პარტნიორი საწყობებიდან. მიწოდებას ჩვეულებრივ სჭირდება 8-დან 50 დღემდე; ვადები სავარაუდოა და გარანტირებული არ არის.",
    policy: "მიწოდების პოლიტიკა",
  },
  de: {
    delivery: "Lieferung 8–50 Tage",
    defect: "Defekte Artikel: Ersatz oder Erstattung",
    returns: "14 Tage Rückgabe",
    notice:
      "Die Produkte werden aus Partnerlagern versendet. Die Lieferung dauert in der Regel 8 bis 50 Tage; das sind Schätzungen, keine garantierten Termine.",
    policy: "Versandkosten",
  },
  fr: {
    delivery: "Livraison 8 à 50 jours",
    defect: "Article défectueux : remplacement ou remboursement",
    returns: "Retours sous 14 jours",
    notice:
      "Les produits sont expédiés depuis des entrepôts partenaires. La livraison prend en général 8 à 50 jours ; ce sont des estimations, non garanties.",
    policy: "Politique de livraison",
  },
  ru: {
    delivery: "Доставка 8–50 дней",
    defect: "Брак: замена или возврат денег",
    returns: "Возврат в течение 14 дней",
    notice:
      "Товары отправляются со складов партнёров. Доставка обычно занимает от 8 до 50 дней; сроки ориентировочные и не гарантируются.",
    policy: "Политика доставки",
  },
  es: {
    delivery: "Entrega en 8–50 días",
    defect: "Artículo defectuoso: reemplazo o reembolso",
    returns: "Devoluciones en 14 días",
    notice:
      "Los productos se envían desde almacenes asociados. La entrega suele tardar de 8 a 50 días; son estimaciones, no fechas garantizadas.",
    policy: "Política de envío",
  },
};

export default function ProductDetails({ product }: { product: any }) {
  const { addItem } = useCart() as any;
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { lang, money } = useI18n() as any;
  const [added, setAdded] = useState(false);
  const [activeImg, setActiveImg] = useState(0);

  const inWishlist = isInWishlist(product.slug);
  const info = INFO[lang] || INFO.en;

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

  // ფოტოები: images მასივი, ან ერთი image. თუ არაფერია, ემოჯი ჩანს.
  const images: string[] = (
    Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : product.image
        ? [product.image]
        : []
  ).filter(Boolean);
  const currentImg = images[Math.min(activeImg, images.length - 1)];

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
        {/* ფოტო / ემოჯი + გალერეა */}
        <div>
          <div
            className="relative w-full h-80 sm:h-[420px] rounded-3xl flex items-center justify-center text-8xl shadow-sm border overflow-hidden group"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--line)",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent pointer-events-none" />

            {currentImg ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={currentImg}
                alt={productName}
                className="relative w-full h-full object-contain"
              />
            ) : (
              <span className="transition-transform duration-500 group-hover:scale-110">
                {product.emoji || "📦"}
              </span>
            )}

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

          {/* მინიატურები (მხოლოდ თუ 2 ან მეტი ფოტოა) */}
          {images.length > 1 && (
            <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
              {images.map((src, i) => (
                <button
                  key={src + i}
                  onClick={() => setActiveImg(i)}
                  aria-label={`${productName} ${i + 1}`}
                  className={`shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-xl border-2 overflow-hidden transition ${
                    i === activeImg
                      ? "border-orange-500"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                  style={{ backgroundColor: "var(--surface)" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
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

          {/* მიწოდების პატიოსანი შეტყობინება */}
          <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs leading-relaxed">
            {info.notice}{" "}
            <Link
              href="/info/shipping"
              className="underline hover:text-orange-500"
            >
              {info.policy}
            </Link>
          </p>

          {/* ინფორმაცია */}
          <div className="grid grid-cols-3 gap-3 pt-2 text-center">
            <div
              className="p-3 rounded-2xl border space-y-1"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--line)",
              }}
            >
              <Truck className="w-5 h-5 mx-auto text-orange-500" />
              <span className="text-[10px] font-bold opacity-80 block">
                {info.delivery}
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
                {info.defect}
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
                {info.returns}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
