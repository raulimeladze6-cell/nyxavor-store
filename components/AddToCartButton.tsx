"use client";

import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useI18n } from "@/context/I18nContext";

interface AddToProps {
  product?: any;
  slug?: string;
  name?: string;
  price?: number;
  emoji?: string;
}

export default function AddToCartButton(props: AddToProps) {
  const { addItem } = useCart();
  const { t, pick } = useI18n();
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    let itemSlug = props.slug;
    let itemName = props.name;
    let itemPrice = props.price;
    let itemEmoji = props.emoji;

    if (props.product) {
      const p = props.product;
      itemSlug = p.slug || p.id || String(Math.random());
      itemPrice = Number(p.price || 0);
      itemEmoji = p.emoji || "🛍️";

      const rawName = p.title || p.name || "პროდუქტი";
      itemName = typeof rawName === "object" ? pick(rawName) : rawName;
    }

    if (itemSlug && itemPrice !== undefined) {
      addItem({
        slug: String(itemSlug),
        name: itemName || "პროდუქტი",
        price: Number(itemPrice),
        emoji: itemEmoji || "🛍️",
      });

      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  return (
    <button
      onClick={handleAdd}
      className={`w-full py-2 px-3 rounded-xl flex items-center justify-center gap-2 text-xs font-bold transition-all duration-200 active:scale-95 shadow-sm ${
        added
          ? "bg-green-600 text-white"
          : "bg-orange-500 hover:bg-orange-600 text-white"
      }`}
    >
      {added ? (
        <>
          <Check className="w-4 h-4" />
          {/* t("added") ან მსგავსი გლობალური გასაღები */}
          <span>{t("added") || "დაემატა!"}</span>
        </>
      ) : (
        <>
          <ShoppingBag className="w-4 h-4" />
          <span>{t("addToCart") || t("cart") || "კალათაში"}</span>
        </>
      )}
    </button>
  );
}
