"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import * as ProductsData from "@/data/products";
import * as homeDict from "@/i18n/homeDictionary";
import { siteText } from "@/i18n/siteDictionary";
import AddToCartButton from "@/components/AddToCartButton";
import { useWishlist } from "@/context/WishlistContext";
import { useI18n } from "@/context/I18nContext";
import { Search, Heart, SlidersHorizontal, ArrowUpDown } from "lucide-react";

export default function CatalogPage() {
  const { lang, money } = useI18n() as any;
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<
    "default" | "price-asc" | "price-desc" | "name"
  >("default");

  // საძიებო სიტყვა ჰედერიდან (?q=...) ან მისამართიდან
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("q");
    if (fromUrl) setSearchQuery(fromUrl);
    const onSearch = (e: Event) => {
      const q = (e as CustomEvent<string>).detail;
      if (typeof q === "string") setSearchQuery(q);
    };
    window.addEventListener("nyxavor-search", onSearch);
    return () => window.removeEventListener("nyxavor-search", onSearch);
  }, []);

  // ტექსტი ლექსიკონიდან (თუ ენაზე არ არის, ინგლისური)
  const dict: any = (siteText as any)[lang] || siteText.en;
  const tx = (key: string): string =>
    dict[key] || (siteText.en as any)[key] || "";

  // კატეგორიების სახელები არჩეულ ენაზე
  const catNames: Record<string, string> =
    (homeDict as any).categoryNames?.[lang] ||
    (homeDict as any).categoryNames?.en ||
    {};

  const getText = (field: any): string => {
    if (!field) return "";
    if (typeof field === "string") return field;
    return field[lang] || field.en || field.ka || "";
  };

  // პროდუქტის პირველი ფოტო (თუ არის)
  const firstImage = (p: any): string => {
    if (Array.isArray(p?.images) && p.images.length > 0) return p.images[0];
    return p?.image || "";
  };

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

    // 2. ძებნა (არჩეულ ენაზე და ინგლისურზე)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((p) => {
        const haystack = `${getText(p?.name)} ${p?.name?.en || ""} ${getText(
          p?.description,
        )}`.toLowerCase();
        return haystack.includes(q);
      });
    }

    // 3. სორტირება
    if (sortBy === "price-asc") {
      result.sort((a, b) => (a?.price || 0) - (b?.price || 0));
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => (b?.price || 0) - (a?.price || 0));
    } else if (sortBy === "name") {
      result.sort((a, b) => getText(a?.name).localeCompare(getText(b?.name)));
    }

    return result;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [PRODUCTS, selectedCategory, searchQuery, sortBy, lang]);

  return (
    <main className="max-w-7xl mx-auto px-4 py-8 space-y-6 min-h-[80vh]">
      {/* HEADER & SEARCH */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-wide">{tx("catalog")}</h1>
          <p className="text-xs opacity-60 mt-1">
            {tx("productsFound")}: {filteredProducts.length}
          </p>
        </div>

        {/* SEARCH BAR */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={tx("search")}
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
            {tx("allCategories")}
          </button>
          {CATEGORIES.map((cat: any) => {
            const catId: string =
              typeof cat === "string" ? cat : cat?.slug || cat?.id || "";
            if (!catId) return null;
            const catName = catNames[catId] || catId;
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
            aria-label={tx("sortBy")}
            className="py-1.5 px-3 text-xs font-bold rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--line)",
              color: "var(--text)",
            }}
          >
            <option value="default">{tx("sortDefault")}</option>
            <option value="price-asc">{tx("sortPriceLow")}</option>
            <option value="price-desc">{tx("sortPriceHigh")}</option>
            <option value="name">{tx("sortName")}</option>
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
          <h3 className="text-base font-bold">{tx("productNotFound")}</h3>
          <p className="text-xs opacity-60">{tx("productNotFoundDesc")}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {filteredProducts.map((product: any) => {
            const slug = product?.slug || "";
            const name = getText(product?.name);
            const price = product?.price || 0;
            const emoji = product?.emoji || "📦";
            const img = firstImage(product);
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
                  aria-label={tx("wishlist")}
                  title={tx("wishlist")}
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
                  <Link href={`/product/${slug}`} className="block">
                    <div
                      className="w-full h-32 sm:h-40 rounded-xl flex items-center justify-center text-5xl mb-3 overflow-hidden"
                      style={{ backgroundColor: "var(--surface-2)" }}
                    >
                      {img ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={img}
                          alt={name}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform group-hover:scale-105"
                        />
                      ) : (
                        <span className="transition-transform group-hover:scale-105">
                          {emoji}
                        </span>
                      )}
                    </div>
                  </Link>

                  <Link
                    href={`/product/${slug}`}
                    className="font-bold text-xs sm:text-sm hover:text-orange-500 transition line-clamp-2 min-h-[2.5rem]"
                  >
                    {name}
                  </Link>

                  <p className="text-sm sm:text-base font-black text-orange-500 mt-2">
                    {money(price)}
                  </p>
                </div>

                <div className="mt-3">
                  <AddToCartButton product={product} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
