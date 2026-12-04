"use client";

import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useI18n } from "@/context/I18nContext";
import { products } from "@/data/products";

const MAX_QTY = 99;

const TEXT: Record<
  string,
  {
    continueShopping: string;
    delivery: string;
    policy: string;
    currencyNote: string;
    itemsLabel: string;
  }
> = {
  en: {
    continueShopping: "Continue shopping",
    delivery:
      "Delivery takes about 8 to 50 days. Products ship from partner warehouses; these are estimates, not guaranteed dates.",
    policy: "Shipping Policy",
    currencyNote:
      "Prices are set in US dollars. Amounts in other currencies are approximate.",
    itemsLabel: "items",
  },
  ka: {
    continueShopping: "შოპინგის გაგრძელება",
    delivery:
      "მიწოდებას სჭირდება დაახლოებით 8-დან 50 დღემდე. პროდუქტი იგზავნება პარტნიორი საწყობებიდან; ვადები სავარაუდოა და გარანტირებული არ არის.",
    policy: "მიწოდების პოლიტიკა",
    currencyNote:
      "ფასები დადგენილია აშშ დოლარში. სხვა ვალუტაში ნაჩვენები თანხა სავარაუდოა.",
    itemsLabel: "ნივთი",
  },
  de: {
    continueShopping: "Weiter einkaufen",
    delivery:
      "Die Lieferung dauert etwa 8 bis 50 Tage. Die Produkte werden aus Partnerlagern versendet; die Angaben sind Schätzungen, keine garantierten Termine.",
    policy: "Versandkosten",
    currencyNote:
      "Die Preise sind in US-Dollar festgelegt. Beträge in anderen Währungen sind ungefähre Umrechnungen.",
    itemsLabel: "Artikel",
  },
  fr: {
    continueShopping: "Continuer vos achats",
    delivery:
      "La livraison prend environ 8 à 50 jours. Les produits sont expédiés depuis des entrepôts partenaires ; ces délais sont des estimations, non garanties.",
    policy: "Politique de livraison",
    currencyNote:
      "Les prix sont fixés en dollars américains. Les montants dans d'autres devises sont approximatifs.",
    itemsLabel: "articles",
  },
  ru: {
    continueShopping: "Продолжить покупки",
    delivery:
      "Доставка занимает примерно от 8 до 50 дней. Товары отправляются со складов партнёров; сроки ориентировочные и не гарантируются.",
    policy: "Политика доставки",
    currencyNote:
      "Цены установлены в долларах США. Суммы в других валютах приблизительные.",
    itemsLabel: "товаров",
  },
  es: {
    continueShopping: "Seguir comprando",
    delivery:
      "La entrega tarda entre 8 y 50 días aproximadamente. Los productos se envían desde almacenes asociados; los plazos son estimaciones, no fechas garantizadas.",
    policy: "Política de envío",
    currencyNote:
      "Los precios están en dólares estadounidenses. Los importes en otras monedas son aproximados.",
    itemsLabel: "artículos",
  },
};

export default function CartPage() {
  const { items, removeItem, changeQuantity, clearCart } = useCart();
  const { t, pick, money, lang, currency } = useI18n() as any;
  const text = TEXT[lang] || TEXT.en;

  const cardStyle = {
    backgroundColor: "var(--surface)",
    borderColor: "var(--line)",
    color: "var(--text)",
  };

  // ფასი ყოველთვის მიმდინარე პროდუქტების სიიდან (ისევე, როგორც სერვერზე)
  const lines = items.map((item) => {
    const product: any = products.find((p) => p.slug === item.slug);
    const unitPrice =
      typeof product?.price === "number" ? product.price : item.price;
    const image: string =
      (Array.isArray(product?.images) && product.images[0]) ||
      product?.image ||
      "";
    return {
      item,
      name: product ? pick(product.name) : item.name,
      unitPrice,
      image,
    };
  });

  const total = lines.reduce(
    (sum, l) => sum + l.unitPrice * l.item.quantity,
    0,
  );
  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-5xl">🛒</p>
        <h1 className="mt-4 text-2xl font-bold">{t("cartEmpty")}</h1>
        <Link
          href="/catalog"
          className="mt-6 inline-block rounded-full bg-orange-500 px-6 py-3 font-bold text-white shadow-lg hover:bg-orange-600 transition"
        >
          {t("backToShop")}
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <h1 className="mb-6 text-2xl font-extrabold text-orange-500">
        {t("cartTitle")}{" "}
        <span className="text-sm font-semibold opacity-60">
          ({count} {text.itemsLabel})
        </span>
      </h1>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* პროდუქტების სია */}
        <div className="lg:col-span-2">
          <ul
            className="divide-y rounded-2xl border px-4 shadow-sm"
            style={cardStyle}
          >
            {lines.map(({ item, name, unitPrice, image }) => (
              <li
                key={item.slug}
                className="flex gap-3 py-4"
                style={{ borderColor: "var(--line)" }}
              >
                {/* ფოტო ან ემოჯი */}
                <Link
                  href={`/product/${item.slug}`}
                  className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl text-4xl sm:h-24 sm:w-24"
                  style={{ backgroundColor: "var(--surface-2)" }}
                  aria-label={name}
                >
                  {image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={image}
                      alt={name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span aria-hidden="true">{item.emoji}</span>
                  )}
                </Link>

                <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                  <div>
                    <Link
                      href={`/product/${item.slug}`}
                      className="line-clamp-2 text-sm font-semibold hover:text-orange-500 transition sm:text-base"
                    >
                      {name}
                    </Link>
                    <p className="mt-0.5 text-sm font-semibold opacity-70">
                      {money(unitPrice)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {/* რაოდენობა */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => changeQuantity(item.slug, -1)}
                        aria-label="-"
                        className="flex h-9 w-9 items-center justify-center rounded-full border font-bold transition hover:opacity-80"
                        style={{
                          backgroundColor: "var(--surface-2)",
                          borderColor: "var(--line)",
                        }}
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span
                        className="w-7 text-center font-semibold"
                        aria-live="polite"
                      >
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => changeQuantity(item.slug, 1)}
                        disabled={item.quantity >= MAX_QTY}
                        aria-label="+"
                        className="flex h-9 w-9 items-center justify-center rounded-full border font-bold transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-40"
                        style={{
                          backgroundColor: "var(--surface-2)",
                          borderColor: "var(--line)",
                        }}
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-extrabold">
                        {money(unitPrice * item.quantity)}
                      </span>
                      <button
                        onClick={() => removeItem(item.slug)}
                        aria-label={t("remove")}
                        title={t("remove")}
                        className="rounded-full p-2 text-red-500 transition hover:bg-red-500/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/catalog"
              className="text-sm font-bold text-orange-500 hover:underline"
            >
              ← {text.continueShopping}
            </Link>
            <button
              onClick={clearCart}
              className="text-sm font-semibold opacity-70 transition hover:opacity-100 hover:text-red-500"
            >
              {t("clearCart")}
            </button>
          </div>
        </div>

        {/* ჯამი (კომპიუტერზე გვერდზე რჩება ფურცლის დროს) */}
        <aside className="h-fit space-y-4 lg:sticky lg:top-24">
          <div
            className="space-y-2 rounded-2xl border p-4 shadow-sm"
            style={cardStyle}
          >
            <div className="flex justify-between text-sm opacity-80">
              <span>{t("subtotal")}</span>
              <span className="font-semibold">{money(total)}</span>
            </div>

            <div
              className="flex items-center justify-between border-t pt-3 text-xl font-extrabold"
              style={{ borderColor: "var(--line)" }}
            >
              <span>{t("total")}</span>
              <span className="font-black text-orange-500">{money(total)}</span>
            </div>

            {currency !== "USD" && (
              <p className="text-[11px] opacity-60">{text.currencyNote}</p>
            )}

            <Link
              href="/checkout"
              className="mt-2 block rounded-full bg-orange-500 px-6 py-3 text-center font-bold text-white shadow-lg transition hover:bg-orange-600 active:scale-[0.98]"
            >
              {t("checkout")}
            </Link>
          </div>

          {/* მიწოდების პატიოსანი ვადა */}
          <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs leading-relaxed">
            {text.delivery}{" "}
            <Link
              href="/info/shipping"
              className="underline hover:text-orange-500"
            >
              {text.policy}
            </Link>
          </p>
        </aside>
      </div>
    </main>
  );
}
