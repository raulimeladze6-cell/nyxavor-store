"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Trash2, ArrowLeft, Check } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { useI18n } from "@/context/I18nContext";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const TEXT: Record<
  string,
  {
    title: string;
    items: string;
    emptyTitle: string;
    emptyBody: string;
    browse: string;
    addAll: string;
    added: string;
    unavailable: string;
    remove: string;
    back: string;
  }
> = {
  en: {
    title: "Wishlist",
    items: "items",
    emptyTitle: "Your wishlist is empty",
    emptyBody:
      "Save products you like by tapping the heart and find them here any time.",
    browse: "Browse products",
    addAll: "Add all to cart",
    added: "Added!",
    unavailable: "No longer available",
    remove: "Remove",
    back: "Back",
  },
  ka: {
    title: "სურვილების სია",
    items: "ნივთი",
    emptyTitle: "შენი სურვილების სია ცარიელია",
    emptyBody:
      "მოწონებული პროდუქტები შეინახე გულზე დაჭერით და ნახე ისინი აქ ნებისმიერ დროს.",
    browse: "პროდუქტების დათვალიერება",
    addAll: "ყველას კალათაში დამატება",
    added: "დაემატა!",
    unavailable: "აღარ არის ხელმისაწვდომი",
    remove: "წაშლა",
    back: "უკან",
  },
  de: {
    title: "Wunschliste",
    items: "Artikel",
    emptyTitle: "Ihre Wunschliste ist leer",
    emptyBody:
      "Speichern Sie Produkte, die Ihnen gefallen, mit einem Tipp auf das Herz und finden Sie sie hier jederzeit wieder.",
    browse: "Produkte ansehen",
    addAll: "Alle in den Warenkorb",
    added: "Hinzugefügt!",
    unavailable: "Nicht mehr verfügbar",
    remove: "Entfernen",
    back: "Zurück",
  },
  fr: {
    title: "Liste de souhaits",
    items: "articles",
    emptyTitle: "Votre liste de souhaits est vide",
    emptyBody:
      "Enregistrez les produits que vous aimez en touchant le cœur et retrouvez-les ici à tout moment.",
    browse: "Voir les produits",
    addAll: "Tout ajouter au panier",
    added: "Ajouté !",
    unavailable: "Plus disponible",
    remove: "Retirer",
    back: "Retour",
  },
  ru: {
    title: "Избранное",
    items: "товаров",
    emptyTitle: "Ваш список избранного пуст",
    emptyBody:
      "Сохраняйте понравившиеся товары, нажимая на сердечко, и находите их здесь в любое время.",
    browse: "Смотреть товары",
    addAll: "Добавить всё в корзину",
    added: "Добавлено!",
    unavailable: "Больше недоступен",
    remove: "Удалить",
    back: "Назад",
  },
  es: {
    title: "Lista de deseos",
    items: "artículos",
    emptyTitle: "Tu lista de deseos está vacía",
    emptyBody:
      "Guarda los productos que te gusten tocando el corazón y encuéntralos aquí cuando quieras.",
    browse: "Ver productos",
    addAll: "Añadir todo al carrito",
    added: "¡Añadido!",
    unavailable: "Ya no disponible",
    remove: "Quitar",
    back: "Volver",
  },
};

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlist() as any;
  const { addItem } = useCart() as any;
  const { lang } = useI18n() as any;
  const [addedAll, setAddedAll] = useState(false);
  const x = TEXT[lang] || TEXT.en;

  const getText = (field: any): string => {
    if (!field) return "";
    if (typeof field === "string") return field;
    return field[lang] || field.en || field.ka || "";
  };

  // სახელი, ფასი და ფოტო ყოველთვის მიმდინარე პროდუქტებიდან
  const entries = (wishlist as any[]).map((item) => ({
    item,
    product: products.find((p) => p.slug === item.slug) as any,
  }));
  const available = entries.filter((e) => e.product);
  const missing = entries.filter((e) => !e.product);

  const addAll = () => {
    available.forEach(({ product }) => {
      addItem({
        slug: product.slug,
        name: getText(product.name),
        price: product.price,
        emoji: product.emoji || "📦",
      });
    });
    setAddedAll(true);
    setTimeout(() => setAddedAll(false), 2000);
  };

  return (
    <main className="mx-auto min-h-[70vh] max-w-6xl px-4 py-8">
      <div className="mb-8 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            aria-label={x.back}
            className="rounded-xl border p-2 transition hover:opacity-80"
            style={{
              backgroundColor: "var(--surface-2)",
              borderColor: "var(--line)",
            }}
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>

          <h1 className="flex items-center gap-2 text-2xl font-black tracking-wide">
            <span>{x.title}</span>
            <Heart className="h-6 w-6 fill-red-500 text-red-500" />
          </h1>
        </div>

        <span className="shrink-0 rounded-full bg-orange-500/10 px-3 py-1 text-xs font-bold text-orange-500">
          {wishlist.length} {x.items}
        </span>
      </div>

      {wishlist.length === 0 ? (
        <div
          className="space-y-4 rounded-2xl border py-16 text-center"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--line)",
          }}
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10 text-red-500">
            <Heart className="h-8 w-8" />
          </div>
          <h2 className="text-lg font-bold">{x.emptyTitle}</h2>
          <p className="mx-auto max-w-sm px-4 text-xs opacity-60">
            {x.emptyBody}
          </p>
          <Link
            href="/catalog"
            className="inline-block rounded-xl bg-orange-500 px-6 py-2.5 text-xs font-bold text-white transition hover:bg-orange-600"
          >
            {x.browse}
          </Link>
        </div>
      ) : (
        <>
          {available.length > 0 && (
            <>
              <div className="mb-4 flex justify-end">
                <button
                  onClick={addAll}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow-md transition active:scale-95 ${
                    addedAll
                      ? "bg-green-600"
                      : "bg-orange-500 hover:bg-orange-600"
                  }`}
                >
                  {addedAll ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <ShoppingBag className="h-4 w-4" />
                  )}
                  {addedAll ? x.added : x.addAll}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4">
                {available.map(({ product }) => (
                  <ProductCard key={product.slug} product={product} />
                ))}
              </div>
            </>
          )}

          {/* პროდუქტები, რომლებიც კატალოგიდან უკვე ამოღებულია */}
          {missing.length > 0 && (
            <ul className="mt-6 space-y-2">
              {missing.map(({ item }) => (
                <li
                  key={item.slug}
                  className="flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm"
                  style={{
                    backgroundColor: "var(--surface)",
                    borderColor: "var(--line)",
                  }}
                >
                  <span className="min-w-0 truncate opacity-70">
                    {item.name} · {x.unavailable}
                  </span>
                  <button
                    onClick={() => removeFromWishlist(item.slug)}
                    aria-label={x.remove}
                    title={x.remove}
                    className="rounded-lg p-2 text-red-500 transition hover:bg-red-500/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </main>
  );
}
