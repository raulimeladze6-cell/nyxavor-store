"use client";

import Link from "next/link";
import { Heart, Star } from "lucide-react";
import AddToCartButton from "@/components/AddToCartButton";
import { useWishlist } from "@/context/WishlistContext";
import { useI18n } from "@/context/I18nContext";
import { siteText } from "@/i18n/siteDictionary";

export default function ProductCard({ product }: { product: any }) {
  const { lang, money } = useI18n() as any;
  const { isInWishlist, toggleWishlist } = useWishlist();

  // ტექსტი ლექსიკონიდან (თუ ენაზე არ არის, ინგლისური)
  const dict: any = (siteText as any)[lang] || siteText.en;
  const tx = (key: string): string =>
    dict[key] || (siteText.en as any)[key] || "";

  const getText = (field: any): string => {
    if (!field) return "";
    if (typeof field === "string") return field;
    return field[lang] || field.en || field.ka || "";
  };

  const slug: string = product?.slug || product?.id || "";
  const name = getText(product?.title || product?.name);
  const price = Number(product?.price || 0);
  const emoji = product?.emoji || "📦";
  const img: string =
    (Array.isArray(product?.images) && product.images[0]) ||
    product?.image ||
    "";

  // ფასდაკლება მხოლოდ რეალური ძველი ფასის შემთხვევაში
  const onSale =
    typeof product?.oldPrice === "number" && product.oldPrice > price;
  const discount = onSale
    ? Math.round((1 - price / product.oldPrice) * 100)
    : 0;

  // შეფასება მხოლოდ რეალური მონაცემის შემთხვევაში
  const hasReviews =
    typeof product?.rating === "number" &&
    typeof product?.reviewsCount === "number" &&
    product.reviewsCount > 0;

  const inWishlist = isInWishlist(slug);

  return (
    <div
      className="group relative flex h-full flex-col justify-between rounded-2xl border p-3 shadow-sm transition-all hover:shadow-lg sm:p-4"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--line)",
      }}
    >
      {/* ფასდაკლების ნიშანი */}
      {onSale && (
        <span className="absolute left-3 top-3 z-10 rounded-md bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
          -{discount}%
        </span>
      )}

      {/* სურვილების ღილაკი */}
      <button
        onClick={() => toggleWishlist({ slug, name, price, emoji })}
        className="absolute right-3 top-3 z-10 rounded-xl p-2 transition-all hover:scale-110"
        style={{ backgroundColor: "var(--surface-2)" }}
        aria-label={tx("wishlist")}
        title={tx("wishlist")}
      >
        <Heart
          className={`h-4 w-4 transition-colors ${
            inWishlist
              ? "fill-red-500 text-red-500"
              : "text-gray-400 hover:text-red-500"
          }`}
        />
      </button>

      <div>
        <Link href={`/product/${slug}`} className="block">
          <div
            className="mb-3 flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl text-5xl"
            style={{ backgroundColor: "var(--surface-2)" }}
          >
            {img ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={img}
                alt={name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:scale-105"
              >
                {emoji}
              </span>
            )}
          </div>
        </Link>

        <Link
          href={`/product/${slug}`}
          className="line-clamp-2 min-h-[2.5rem] text-xs font-bold transition hover:text-orange-500 sm:text-sm"
        >
          {name}
        </Link>

        {hasReviews && (
          <div className="mt-1 flex items-center gap-1">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            <span
              className="text-[11px] font-semibold"
              style={{ color: "var(--muted)" }}
            >
              {product.rating}
            </span>
            <span className="text-[10px]" style={{ color: "var(--muted-2)" }}>
              ({product.reviewsCount})
            </span>
          </div>
        )}

        <div className="mt-2 flex items-baseline gap-1.5">
          <span className="text-sm font-black text-orange-500 sm:text-base">
            {money(price)}
          </span>
          {onSale && (
            <span
              className="text-[11px] line-through"
              style={{ color: "var(--muted-2)" }}
            >
              {money(product.oldPrice)}
            </span>
          )}
        </div>
      </div>

      <div className="mt-3">
        <AddToCartButton product={product} />
      </div>
    </div>
  );
}
