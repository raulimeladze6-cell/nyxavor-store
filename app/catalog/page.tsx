"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import * as ProductsData from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import {
  Search,
  Heart,
  ShoppingBag,
  SlidersHorizontal,
  ArrowUpDown,
} from "lucide-react";

// კატეგორიების ქართული სახელები
const CATEGORY_NAMES: Record<string, string> = {
  electronics: "ელექტრონიკა",
  home: "სახლი",
  beauty: "სილამაზე",
  fashion: "მოდა",
  sports: "სპორტი",
  kids: "ბავშვები",
  pets: "შინაური ცხოველები",
  auto: "ავტო",
};

// პროდუქტის სახელი ტექსტად (ქართული, თუ არა და ინგლისური)
const getName = (p: any): string => {
  if (typeof p?.name === "string") return p.name;
  return p?.name?.ka || p?.name?.en || "პროდუქტი";
};

export default function CatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<
    "default" | "price-asc" | "price-desc" | "name"
  >("default");

  const { addItem } = useCart() as any;
  const { isInWishlist, toggleWishlist } = useWishlist();

  // უსაფრთხო მასივები, რომ შეცდომა არასდროს გამოიწვიოს
  const rawProducts =
    (ProductsData as any).PRODUCTS ||
    (ProductsData as any).products ||
    (ProductsData as any).default ||
    [];
  const PRODUCTS = Array.isArray(rawProducts) ? rawProducts : [];

  const rawCategories =
    (ProductsData as any).CATEGORIES || (ProductsData as any).categories || [];
  const CATEGORIES = Array.isArray(rawCategories) ? rawCategories : [];

  // ფილტრაციისა და სორტირების ლოგიკა
  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    // 1. კატეგორიის ფილტრი
    if (selectedCategory !== "all") {
      result = result.filter(
        (p) => p?.category?.toLowerCase() === selectedCategory.toLowerCase(),
      );
    }

    // 2. ძებნა
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((p) => {
        const nameStr =
          typeof p?.name === "string" ? p.name : JSON.stringify(p?.name || "");
        const descStr =
          typeof p?.description === "string"
            ? p.description
            : JSON.stringify(p?.description || "");
        return (
          nameStr.toLowerCase().includes(q) || descStr.toLowerCase().includes(q)
        );
      });
    }

    // 3. სორტირება
    if (sortBy === "price-asc") {
      result.sort((a, b) => (a?.price || 0) - (b?.price || 0));
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => (b?.price || 0) - (a?.price || 0));
    } else if (sortBy === "name") {
      result.sort((a, b) => getName(a).localeCompare(getName(b)));
    }

    return result;
  }, [PRODUCTS, selectedCategory, searchQuery, sortBy]);

  return (
    <main className="max-w-7xl mx-auto px-4 py-8 space-y-6 min-h-[80vh]">
      {/* HEADER & SEARCH */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-wide">
            პროდუქციის კატალოგი
          </h1>
          <p className="text-xs opacity-60 mt-1">
            სულ ნაპოვნია {filteredProducts.length} პროდუქტი
          </p>
        </div>

        {/* SEARCH BAR */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="მოძებნე კატალოგში..."
            className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 border transition-all"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--line)",
              color: "var(--text)",
            }}
          />
        </div>
      </div>

      {/* FILTERS & SORT BAR */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t"
        style={{ borderColor: "var(--line)" }}
      >
        {/* CATEGORY BUTTONS */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none max-w-full">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              selectedCategory === "all"
                ? "bg-orange-500 text-white shadow-sm"
                : "hover:opacity-80"
            }`}
            style={
              selectedCategory !== "all"
                ? { backgroundColor: "var(--surface-2)", color: "var(--text)" }
                : {}
            }
          >
            ყველა
          </button>
          {CATEGORIES.map((cat: any) => {
            // კატეგორია შეიძლება იყოს ტექსტი ("pets") ან ობიექტი
            const catId: string =
              typeof cat === "string" ? cat : cat?.slug || cat?.id || "";
            if (!catId) return null;
            const catName =
              CATEGORY_NAMES[catId] ||
              (typeof cat === "object" ? cat?.name : undefined) ||
              catId;
            return (
              <button
                key={catId}
                onClick={() => setSelectedCategory(catId)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                  selectedCategory === catId
                    ? "bg-orange-500 text-white shadow-sm"
                    : "hover:opacity-80"
                }`}
                style={
                  selectedCategory !== catId
                    ? {
                        backgroundColor: "var(--surface-2)",
                        color: "var(--text)",
                      }
                    : {}
                }
              >
                {catName}
              </button>
            );
          })}
        </div>

        {/* SORT DROPDOWN */}
        <div className="flex items-center gap-2 ml-auto">
          <ArrowUpDown className="w-4 h-4 text-gray-400" />
          <select
            value={sortBy}
            onChange={(e: any) => setSortBy(e.target.value)}
            className="py-1.5 px-3 text-xs font-bold rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--line)",
              color: "var(--text)",
            }}
          >
            <option value="default">სორტირება: ჩვეულებრივი</option>
            <option value="price-asc">ფასი: დაბლიდან მაღლა</option>
            <option value="price-desc">ფასი: მაღლიდან დაბლა</option>
            <option value="name">სახელით (A-Z)</option>
          </select>
        </div>
      </div>

      {/* PRODUCTS GRID */}
      {filteredProducts.length === 0 ? (
        <div
          className="text-center py-16 rounded-2xl border space-y-3"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--line)",
          }}
        >
          <SlidersHorizontal className="w-10 h-10 mx-auto text-gray-400" />
          <h3 className="text-base font-bold">პროდუქტი ვერ მოიძებნა</h3>
          <p className="text-xs opacity-60">
            სცადე სხვა საკვანძო სიტყვა ან შეცვალე ფილტრი.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {filteredProducts.map((product: any) => {
            const slug = product?.slug || "";
            const name = getName(product);
            const price = product?.price || 0;
            const emoji = product?.emoji || "📦";
            const inWishlist = isInWishlist(slug);

            return (
              <div
                key={slug}
                className="group relative rounded-2xl p-4 border transition-all flex flex-col justify-between hover:shadow-lg"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--line)",
                }}
              >
                {/* WISHLIST BUTTON */}
                <button
                  onClick={() =>
                    toggleWishlist({
                      slug,
                      name,
                      price,
                      emoji,
                    })
                  }
                  className="absolute top-3 right-3 p-2 rounded-xl transition-all z-10 hover:scale-110"
                  style={{ backgroundColor: "var(--surface-2)" }}
                  title={
                    inWishlist ? "სურვილებიდან ამოშლა" : "სურვილებში დამატება"
                  }
                >
                  <Heart
                    className={`w-4 h-4 transition-colors ${
                      inWishlist
                        ? "text-red-500 fill-red-500"
                        : "text-gray-400 hover:text-red-500"
                    }`}
                  />
                </button>

                <div>
                  <div
                    className="w-full h-32 sm:h-40 rounded-xl flex items-center justify-center text-5xl mb-3 transition-transform group-hover:scale-105"
                    style={{ backgroundColor: "var(--surface-2)" }}
                  >
                    {emoji}
                  </div>

                  <Link
                    href={`/product/${slug}`}
                    className="font-bold text-xs sm:text-sm hover:text-orange-500 transition line-clamp-2 min-h-[2.5rem]"
                  >
                    {name}
                  </Link>

                  <p className="text-sm sm:text-base font-black text-orange-500 mt-2">
                    €{price}
                  </p>
                </div>

                <button
                  onClick={() =>
                    addItem({
                      slug,
                      name,
                      price,
                      emoji,
                    })
                  }
                  className="w-full mt-3 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition active:scale-95 shadow-sm"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  კალათაში
                </button>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
