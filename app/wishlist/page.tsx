"use client";

import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { Heart, ShoppingBag, Trash2, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addItem } = useCart() as any;

  const handleAddToCart = (item: any) => {
    addItem({
      slug: item.slug,
      name: item.name,
      price: item.price,
      emoji: item.emoji || "📦",
    });
  };

  return (
    <main className="max-w-6xl mx-auto px-4 py-8 min-h-[70vh]">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="p-2 rounded-xl border transition hover:opacity-80"
            style={{
              backgroundColor: "var(--surface-2)",
              borderColor: "var(--line)",
            }}
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>

          <h1 className="text-2xl font-black tracking-wide flex items-center gap-2">
            <span>სურვილების სია</span>
            <Heart className="w-6 h-6 text-red-500 fill-red-500" />
          </h1>
        </div>

        <span className="text-xs font-bold px-3 py-1 rounded-full bg-orange-500/10 text-orange-500">
          {wishlist.length} ნივთი
        </span>
      </div>

      {wishlist.length === 0 ? (
        <div
          className="text-center py-16 rounded-2xl border space-y-4"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--line)",
          }}
        >
          <div className="w-16 h-16 mx-auto rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
            <Heart className="w-8 h-8" />
          </div>
          <h2 className="text-lg font-bold">შენი სურვილების სია ცარიელია</h2>
          <p className="text-xs opacity-60 max-w-sm mx-auto">
            მოწონებული პროდუქტები შეინახე გულის აიქონზე დაჭერით და ნახე ისინი აქ
            ნებისმიერ დროს.
          </p>
          <Link
            href="/catalog"
            className="inline-block px-6 py-2.5 rounded-xl bg-orange-500 text-white font-bold text-xs hover:bg-orange-600 transition"
          >
            პროდუქტების დათვალიერება
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {wishlist.map((item) => (
            <div
              key={item.slug}
              className="relative group rounded-2xl p-4 border transition-all flex flex-col justify-between"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--line)",
              }}
            >
              {/* REMOVE BUTTON */}
              <button
                onClick={() => removeFromWishlist(item.slug)}
                className="absolute top-3 right-3 p-1.5 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition z-10"
                title="წაშლა"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              <div>
                {/* EMOJI / IMAGE CONTAINER */}
                <div
                  className="w-full h-36 rounded-xl flex items-center justify-center text-5xl mb-3"
                  style={{ backgroundColor: "var(--surface-2)" }}
                >
                  {item.emoji || "📦"}
                </div>

                <Link
                  href={`/product/${item.slug}`}
                  className="font-bold text-sm hover:text-orange-500 transition line-clamp-1"
                >
                  {item.name}
                </Link>

                <p className="text-base font-black text-orange-500 mt-1">
                  €{item.price}
                </p>
              </div>

              <button
                onClick={() => handleAddToCart(item)}
                className="w-full mt-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold flex items-center justify-center gap-2 transition active:scale-95 shadow-md"
              >
                <ShoppingBag className="w-4 h-4" />
                კალათაში დამატება
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
