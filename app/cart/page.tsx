"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useI18n } from "@/context/I18nContext";
import { products } from "@/data/products";

export default function CartPage() {
  const { items, removeItem, changeQuantity, clearCart, totalPrice } =
    useCart();
  const { t, pick, money } = useI18n();

  const cardStyle = {
    backgroundColor: "var(--surface)",
    borderColor: "var(--line)",
    color: "var(--text)",
  };

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-5xl">🛒</p>
        <h1 className="mt-4 text-2xl font-bold">{t("cartEmpty")}</h1>
        <Link
          href="/"
          className="mt-6 inline-block rounded-full bg-orange-500 px-6 py-3 font-bold text-white shadow-lg hover:bg-orange-600 transition"
        >
          {t("backToShop")}
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <h1 className="mb-6 text-2xl font-extrabold text-orange-500">
        {t("cartTitle")}
      </h1>

      <ul
        className="divide-y rounded-2xl border px-4 shadow-sm"
        style={{ ...cardStyle, borderColor: "var(--line)" }}
      >
        {items.map((item) => {
          const product = products.find((p) => p.slug === item.slug);
          const name = product ? pick(product.name) : item.name;
          return (
            <li
              key={item.slug}
              className="flex flex-wrap items-center gap-3 py-4"
              style={{ borderColor: "var(--line)" }}
            >
              <span className="text-4xl">{item.emoji}</span>
              <div className="min-w-0 flex-1">
                <p className="font-medium">{name}</p>
                <p className="text-sm font-semibold opacity-70">
                  {money(item.price)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => changeQuantity(item.slug, -1)}
                  aria-label="-"
                  className="h-8 w-8 rounded-full border flex items-center justify-center font-bold hover:opacity-80 transition"
                  style={{
                    backgroundColor: "var(--surface-2)",
                    borderColor: "var(--line)",
                  }}
                >
                  −
                </button>
                <span className="w-6 text-center font-semibold">
                  {item.quantity}
                </span>
                <button
                  onClick={() => changeQuantity(item.slug, 1)}
                  aria-label="+"
                  className="h-8 w-8 rounded-full border flex items-center justify-center font-bold hover:opacity-80 transition"
                  style={{
                    backgroundColor: "var(--surface-2)",
                    borderColor: "var(--line)",
                  }}
                >
                  +
                </button>
              </div>
              <button
                onClick={() => removeItem(item.slug)}
                className="text-sm font-semibold text-red-500 hover:text-red-400 transition"
              >
                {t("remove")}
              </button>
            </li>
          );
        })}
      </ul>

      {/* ჯამური თანხა */}
      <div
        className="mt-6 rounded-2xl border p-4 shadow-sm space-y-2"
        style={cardStyle}
      >
        <div className="flex justify-between text-sm opacity-80">
          <span>{t("subtotal")}</span>
          <span className="font-semibold">{money(totalPrice)}</span>
        </div>

        <div
          className="flex items-center justify-between border-t pt-3 text-xl font-extrabold"
          style={{ borderColor: "var(--line)" }}
        >
          <span>{t("total")}</span>
          <span className="text-orange-500 font-black">
            {money(totalPrice)}
          </span>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/checkout"
          className="flex-1 rounded-full bg-orange-500 px-6 py-3 text-center font-bold text-white shadow-lg hover:bg-orange-600 transition"
        >
          {t("checkout")}
        </Link>
        <button
          onClick={clearCart}
          className="rounded-full border px-6 py-3 font-semibold hover:opacity-80 transition"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--line)",
            color: "var(--text)",
          }}
        >
          {t("clearCart")}
        </button>
      </div>
    </main>
  );
}
