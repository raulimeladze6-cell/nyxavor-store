"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { useI18n } from "@/context/I18nContext";
import { siteText } from "@/i18n/siteDictionary";
import * as homeDict from "@/i18n/homeDictionary";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import {
  Heart,
  ShoppingBag,
  ShieldCheck,
  Truck,
  RefreshCw,
  Check,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
} from "lucide-react";

const MAX_QTY = 10;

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
    qty: string;
    related: string;
    home: string;
    prev: string;
    next: string;
  }
> = {
  en: {
    delivery: "Delivery 8–50 days",
    defect: "Defective items replaced or refunded",
    returns: "14-day returns",
    notice:
      "Products ship from partner warehouses. Delivery usually takes 8 to 50 days; these are estimates, not guaranteed dates.",
    policy: "Shipping Policy",
    qty: "Quantity",
    related: "You may also like",
    home: "Home",
    prev: "Previous photo",
    next: "Next photo",
  },
  ka: {
    delivery: "მიწოდება 8-50 დღე",
    defect: "ხარვეზიანი ნივთი იცვლება ან თანხა გიბრუნდებათ",
    returns: "14 დღიანი დაბრუნება",
    notice:
      "პროდუქტი იგზავნება პარტნიორი საწყობებიდან. მიწოდებას ჩვეულებრივ სჭირდება 8-დან 50 დღემდე; ვადები სავარაუდოა და გარანტირებული არ არის.",
    policy: "მიწოდების პოლიტიკა",
    qty: "რაოდენობა",
    related: "შეიძლება მოგეწონოთ",
    home: "მთავარი",
    prev: "წინა ფოტო",
    next: "შემდეგი ფოტო",
  },
  de: {
    delivery: "Lieferung 8–50 Tage",
    defect: "Defekte Artikel: Ersatz oder Erstattung",
    returns: "14 Tage Rückgabe",
    notice:
      "Die Produkte werden aus Partnerlagern versendet. Die Lieferung dauert in der Regel 8 bis 50 Tage; das sind Schätzungen, keine garantierten Termine.",
    policy: "Versandkosten",
    qty: "Menge",
    related: "Das könnte Ihnen auch gefallen",
    home: "Start",
    prev: "Vorheriges Foto",
    next: "Nächstes Foto",
  },
  fr: {
    delivery: "Livraison 8 à 50 jours",
    defect: "Article défectueux : remplacement ou remboursement",
    returns: "Retours sous 14 jours",
    notice:
      "Les produits sont expédiés depuis des entrepôts partenaires. La livraison prend en général 8 à 50 jours ; ce sont des estimations, non garanties.",
    policy: "Politique de livraison",
    qty: "Quantité",
    related: "Vous aimerez aussi",
    home: "Accueil",
    prev: "Photo précédente",
    next: "Photo suivante",
  },
  ru: {
    delivery: "Доставка 8–50 дней",
    defect: "Брак: замена или возврат денег",
    returns: "Возврат в течение 14 дней",
    notice:
      "Товары отправляются со складов партнёров. Доставка обычно занимает от 8 до 50 дней; сроки ориентировочные и не гарантируются.",
    policy: "Политика доставки",
    qty: "Количество",
    related: "Вам также может понравиться",
    home: "Главная",
    prev: "Предыдущее фото",
    next: "Следующее фото",
  },
  es: {
    delivery: "Entrega en 8–50 días",
    defect: "Artículo defectuoso: reemplazo o reembolso",
    returns: "Devoluciones en 14 días",
    notice:
      "Los productos se envían desde almacenes asociados. La entrega suele tardar de 8 a 50 días; son estimaciones, no fechas garantizadas.",
    policy: "Política de envío",
    qty: "Cantidad",
    related: "También te puede gustar",
    home: "Inicio",
    prev: "Foto anterior",
    next: "Foto siguiente",
  },
};

export default function ProductDetails({ product }: { product: any }) {
  const { addItem } = useCart() as any;
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { lang, money } = useI18n() as any;
  const [added, setAdded] = useState(false);
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const touchStartX = useRef<number | null>(null);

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
  const safeIndex = Math.min(activeImg, Math.max(images.length - 1, 0));
  const currentImg = images[safeIndex];

  const categoryLabel =
    (homeDict as any).categoryNames?.[lang]?.[product.category] ||
    product.category ||
    tx("trendingProduct");

  // მსგავსი პროდუქტები: ჯერ იგივე კატეგორია, შემდეგ დანარჩენი
  const related = [
    ...products.filter(
      (p) => p.slug !== product.slug && p.category === product.category,
    ),
    ...products.filter(
      (p) => p.slug !== product.slug && p.category !== product.category,
    ),
  ].slice(0, 4);

  const go = (delta: number) => {
    if (images.length < 2) return;
    setActiveImg((i) => (i + delta + images.length) % images.length);
  };

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) {
      addItem({
        slug: product.slug,
        name: productName,
        price: product.price,
        emoji: product.emoji || "📦",
      });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const addButton = (extraClass = "") => (
    <button
      onClick={handleAdd}
      className={`flex items-center justify-center gap-2 rounded-2xl py-4 text-sm font-bold text-white shadow-lg transition active:scale-[0.98] ${
        added
          ? "bg-green-600 shadow-green-600/20"
          : "bg-orange-500 shadow-orange-500/20 hover:bg-orange-600"
      } ${extraClass}`}
    >
      {added ? (
        <>
          <Check className="h-5 w-5" />
          {ADDED[lang] || ADDED.en}
        </>
      ) : (
        <>
          <ShoppingBag className="h-5 w-5" />
          {tx("addToCart")}
        </>
      )}
    </button>
  );

  const infoBox = {
    backgroundColor: "var(--surface)",
    borderColor: "var(--line)",
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 pb-32 md:py-8 md:pb-8">
      {/* გზა ზემოთ */}
      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex flex-wrap items-center gap-1.5 text-xs"
        style={{ color: "var(--muted-2)" }}
      >
        <Link href="/" className="hover:text-orange-500">
          {info.home}
        </Link>
        <span aria-hidden="true">›</span>
        <Link href="/catalog" className="hover:text-orange-500">
          {tx("catalog")}
        </Link>
        <span aria-hidden="true">›</span>
        <Link
          href={`/catalog?cat=${product.category}`}
          className="hover:text-orange-500"
        >
          {categoryLabel}
        </Link>
      </nav>

      <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
        {/* ფოტო / ემოჯი + გალერეა */}
        <div>
          <div
            tabIndex={images.length > 1 ? 0 : -1}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") go(-1);
              if (e.key === "ArrowRight") go(1);
            }}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
            }}
            className="group relative flex h-80 w-full items-center justify-center overflow-hidden rounded-3xl border text-8xl shadow-sm sm:h-[420px]"
            style={infoBox}
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent" />

            {currentImg ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={currentImg}
                alt={productName}
                className="relative h-full w-full object-contain"
              />
            ) : (
              <span
                aria-hidden="true"
                className="transition-transform duration-500 group-hover:scale-110"
              >
                {product.emoji || "📦"}
              </span>
            )}

            {/* ისრები (მხოლოდ თუ 2 ან მეტი ფოტოა) */}
            {images.length > 1 && (
              <>
                <button
                  onClick={() => go(-1)}
                  aria-label={info.prev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border p-2 shadow-md backdrop-blur-md transition hover:scale-105"
                  style={infoBox}
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => go(1)}
                  aria-label={info.next}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border p-2 shadow-md backdrop-blur-md transition hover:scale-105"
                  style={infoBox}
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <span
                  className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                  style={infoBox}
                >
                  {safeIndex + 1} / {images.length}
                </span>
              </>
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
              className="absolute right-4 top-4 rounded-2xl border p-3 shadow-md backdrop-blur-md transition-all hover:scale-110 active:scale-95"
              style={infoBox}
              aria-label={tx("wishlist")}
              title={tx("wishlist")}
            >
              <Heart
                className={`h-5 w-5 transition-colors ${
                  inWishlist
                    ? "fill-red-500 text-red-500"
                    : "text-gray-400 hover:text-red-500"
                }`}
              />
            </button>
          </div>

          {/* მინიატურები (მხოლოდ თუ 2 ან მეტი ფოტოა) */}
          {images.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {images.map((src, i) => (
                <button
                  key={src + i}
                  onClick={() => setActiveImg(i)}
                  aria-label={`${productName} ${i + 1}`}
                  aria-current={i === safeIndex}
                  className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition sm:h-20 sm:w-20 ${
                    i === safeIndex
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
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* პროდუქტის ინფო */}
        <div className="space-y-6">
          <div>
            <span className="rounded-full bg-orange-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange-500">
              {categoryLabel}
            </span>
            <h1 className="mt-3 text-2xl font-black sm:text-3xl">
              {productName}
            </h1>
            <p className="mt-2 text-3xl font-black text-orange-500">
              {money(product.price)}
            </p>
          </div>

          <p
            className="border-b border-t py-4 text-sm leading-relaxed opacity-80"
            style={{ borderColor: "var(--line)" }}
          >
            {productDesc}
          </p>

          {/* რაოდენობა და ღილაკი */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold">{info.qty}</span>
              <div
                className="flex items-center rounded-full border"
                style={infoBox}
              >
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  disabled={qty <= 1}
                  aria-label="-"
                  className="flex h-10 w-10 items-center justify-center rounded-full transition hover:opacity-70 disabled:opacity-30"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center font-bold" aria-live="polite">
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))}
                  disabled={qty >= MAX_QTY}
                  aria-label="+"
                  className="flex h-10 w-10 items-center justify-center rounded-full transition hover:opacity-70 disabled:opacity-30"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {addButton("w-full")}
          </div>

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
            {[
              { Icon: Truck, text: info.delivery },
              { Icon: ShieldCheck, text: info.defect },
              { Icon: RefreshCw, text: info.returns },
            ].map(({ Icon, text }) => (
              <div
                key={text}
                className="space-y-1 rounded-2xl border p-3"
                style={infoBox}
              >
                <Icon className="mx-auto h-5 w-5 text-orange-500" />
                <span className="block text-[10px] font-bold opacity-80">
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* მსგავსი პროდუქტები */}
      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 text-lg font-bold">{info.related}</h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* მობილურზე მიმაგრებული ღილაკი ქვედა მენიუს თავზე */}
      <div
        className="fixed inset-x-0 z-30 flex items-center gap-3 border-t px-4 py-2 backdrop-blur-md md:hidden"
        style={{
          bottom: "calc(4rem + env(safe-area-inset-bottom))",
          backgroundColor: "var(--surface)",
          borderColor: "var(--line)",
        }}
      >
        <div className="min-w-0">
          <p className="truncate text-xs opacity-70">{productName}</p>
          <p className="text-lg font-black text-orange-500">
            {money(product.price * qty)}
          </p>
        </div>
        {addButton("flex-1 py-3")}
      </div>
    </div>
  );
}
