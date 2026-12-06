"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  FormEvent,
  KeyboardEvent,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  ShoppingBag,
  Settings,
  User,
  LogOut,
  Heart,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";
import SettingsPanel from "@/components/SettingsPanel";
import { useI18n } from "@/context/I18nContext";
import { siteText } from "@/i18n/siteDictionary";
import { products } from "@/data/products";

const SEARCH_TEXT: Record<string, { none: string; all: string }> = {
  en: { none: "No products found", all: "See all results" },
  ka: { none: "პროდუქტი ვერ მოიძებნა", all: "ყველა შედეგის ნახვა" },
  de: { none: "Keine Produkte gefunden", all: "Alle Ergebnisse ansehen" },
  fr: { none: "Aucun produit trouvé", all: "Voir tous les résultats" },
  ru: { none: "Товары не найдены", all: "Показать все результаты" },
  es: { none: "No se encontraron productos", all: "Ver todos los resultados" },
};

export default function Header() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const searchRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const cartContext = useCart() as any;
  const items = cartContext?.items || [];
  const totalItems = items.reduce(
    (acc: number, item: any) => acc + (item.quantity || 1),
    0,
  );

  const { wishlist } = useWishlist();

  const auth = useAuth() as any;
  const user = auth?.user || auth?.currentUser || null;

  const { lang, money } = useI18n() as any;
  const t: any = (siteText as any)[lang] || siteText.en;
  const st = SEARCH_TEXT[lang] || SEARCH_TEXT.en;

  const iconBtn = "relative p-2 sm:p-2.5 rounded-xl transition shrink-0";
  const iconStyle = {
    backgroundColor: "var(--surface-2)",
    color: "var(--text)",
  };

  const getText = (field: any): string => {
    if (!field) return "";
    if (typeof field === "string") return field;
    return field[lang] || field.en || field.ka || "";
  };

  // ცოცხალი ძებნის შედეგები (მინიმუმ 2 სიმბოლოდან)
  const trimmed = query.trim();
  const results = useMemo(() => {
    const q = trimmed.toLowerCase();
    if (q.length < 2) return [] as any[];
    return (products as any[])
      .filter((p) => {
        const hay = `${getText(p.name)} ${p.name?.en || ""} ${getText(
          p.description,
        )}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 5);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trimmed, lang]);

  const showDropdown = open && trimmed.length >= 2;

  // სიის დახურვა ველის გარეთ დაჭერისას
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const closeSearch = () => {
    setOpen(false);
    setActive(-1);
  };

  const goToProduct = (slug: string) => {
    closeSearch();
    setQuery("");
    router.push(`/product/${slug}`);
  };

  const goToCatalog = () => {
    const q = trimmed;
    if (!q) return;
    closeSearch();
    router.push(`/catalog?q=${encodeURIComponent(q)}`);
    // თუ კატალოგი უკვე ღიაა, ეს ახალ საძიებო სიტყვას მაშინვე გადასცემს
    window.dispatchEvent(new CustomEvent("nyxavor-search", { detail: q }));
  };

  const submitSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (showDropdown && active >= 0 && results[active]) {
      goToProduct(results[active].slug);
      return;
    }
    goToCatalog();
  };

  const onSearchKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      closeSearch();
      return;
    }
    if (!showDropdown || results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (i + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (i <= 0 ? results.length - 1 : i - 1));
    }
  };

  return (
    <>
      <header
        className="sticky top-0 z-40 w-full border-b transition-colors shadow-sm"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--line)",
        }}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2 md:py-0 md:h-16 flex flex-wrap md:flex-nowrap items-center justify-between gap-x-2 gap-y-2 md:gap-4">
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-1.5 shrink-0">
            <span className="text-lg sm:text-xl font-black tracking-wider text-orange-600 dark:text-orange-500 uppercase">
              NYXAVOR
            </span>
            <span className="text-[9px] sm:text-[10px] bg-orange-500 text-white font-bold px-1.5 py-0.5 rounded tracking-wide uppercase">
              STORE
            </span>
          </Link>

          {/* SEARCH BAR (ტელეფონზე ცალკე რიგში) */}
          <div
            ref={searchRef}
            className="order-last md:order-none w-full md:w-auto md:flex-1 md:max-w-md md:mx-2"
          >
            <form onSubmit={submitSearch} role="search" className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setOpen(true);
                  setActive(-1);
                }}
                onFocus={() => setOpen(true)}
                onKeyDown={onSearchKeyDown}
                role="combobox"
                aria-expanded={showDropdown}
                aria-controls="search-results"
                aria-autocomplete="list"
                aria-label={t.search || "Search"}
                placeholder={t.search || "მოძებნე პროდუქტი..."}
                autoComplete="off"
                className="w-full pl-9 pr-4 py-2 text-base md:text-xs rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 border-none transition-all"
                style={{
                  backgroundColor: "var(--surface-2)",
                  color: "var(--text)",
                }}
              />

              {/* ჩამოშლილი შედეგები */}
              {showDropdown && (
                <div
                  id="search-results"
                  role="listbox"
                  className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border shadow-2xl"
                  style={{
                    backgroundColor: "var(--surface)",
                    borderColor: "var(--line)",
                    color: "var(--text)",
                  }}
                >
                  {results.length === 0 ? (
                    <p
                      className="px-4 py-3 text-sm"
                      style={{ color: "var(--muted-2)" }}
                    >
                      {st.none}
                    </p>
                  ) : (
                    <>
                      <ul>
                        {results.map((p: any, i: number) => {
                          const img: string =
                            (Array.isArray(p.images) && p.images[0]) ||
                            p.image ||
                            "";
                          return (
                            <li
                              key={p.slug}
                              role="option"
                              aria-selected={i === active}
                            >
                              <Link
                                href={`/product/${p.slug}`}
                                onClick={() => {
                                  closeSearch();
                                  setQuery("");
                                }}
                                onMouseEnter={() => setActive(i)}
                                className="flex items-center gap-3 px-3 py-2.5 transition"
                                style={{
                                  backgroundColor:
                                    i === active
                                      ? "var(--surface-2)"
                                      : "transparent",
                                }}
                              >
                                <span
                                  className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg text-xl"
                                  style={{
                                    backgroundColor: "var(--surface-2)",
                                  }}
                                >
                                  {img ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img
                                      src={img}
                                      alt=""
                                      className="h-full w-full object-cover"
                                    />
                                  ) : (
                                    <span aria-hidden="true">
                                      {p.emoji || "📦"}
                                    </span>
                                  )}
                                </span>
                                <span className="min-w-0 flex-1 truncate text-sm font-medium">
                                  {getText(p.name)}
                                </span>
                                <span className="shrink-0 text-sm font-bold text-orange-500">
                                  {money(p.price)}
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                      <button
                        type="button"
                        onClick={goToCatalog}
                        className="block w-full border-t px-4 py-2.5 text-left text-xs font-bold text-orange-500 transition hover:opacity-80"
                        style={{ borderColor: "var(--line)" }}
                      >
                        {st.all} →
                      </button>
                    </>
                  )}
                </div>
              )}
            </form>
          </div>

          {/* ACTIONS */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* USER PROFILE */}
            {user ? (
              <>
                {/* დესკტოპი / დიდი ეკრანი */}
                <div className="hidden sm:flex items-center gap-2">
                  <Link
                    href="/profile"
                    className="flex items-center gap-1.5 py-1.5 px-3 rounded-xl text-xs font-semibold hover:opacity-80 transition"
                    style={iconStyle}
                  >
                    <User className="w-4 h-4 text-orange-500" />
                    <span className="max-w-[120px] truncate">
                      {user.email || user.name || "პროფილი"}
                    </span>
                  </Link>
                  <button
                    onClick={() => auth.signOut()}
                    aria-label="გასვლა"
                    className="p-2 rounded-xl transition hover:bg-red-500/10 hover:text-red-500"
                    style={iconStyle}
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>

                {/* ტელეფონი: მხოლოდ ხატულა */}
                <Link
                  href="/profile"
                  aria-label="პროფილი"
                  className={`sm:hidden ${iconBtn}`}
                  style={iconStyle}
                >
                  <User className="w-5 h-5 text-orange-500" />
                </Link>
              </>
            ) : (
              <button
                onClick={() => auth.openAuth("login")}
                aria-label="შესვლა"
                className="flex items-center gap-1.5 py-2 px-2.5 sm:px-3 rounded-xl transition text-xs font-bold bg-orange-500 hover:bg-orange-600 text-white shadow-sm shrink-0"
              >
                <User className="w-4 h-4" />
                <span className="hidden sm:inline">შესვლა / რეგისტრაცია</span>
              </button>
            )}

            {/* WISHLIST BUTTON */}
            <Link
              href="/wishlist"
              className={iconBtn}
              style={iconStyle}
              title="სურვილების სია"
              aria-label="სურვილების სია"
            >
              <Heart className="w-5 h-5 text-red-500" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white dark:border-[#121214]">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* SETTINGS */}
            <button
              onClick={() => setIsSettingsOpen(true)}
              aria-label="Settings"
              className={iconBtn}
              style={iconStyle}
            >
              <Settings className="w-5 h-5" />
            </button>

            {/* CART */}
            <Link
              href="/cart"
              aria-label="Cart"
              className="relative p-2 sm:p-2.5 rounded-xl bg-orange-500 text-white hover:bg-orange-600 transition shadow-sm shrink-0"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white dark:border-[#121214]">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* DESKTOP NAV */}
        <nav
          className="hidden md:flex items-center justify-center gap-8 py-2.5 px-4 border-t transition-colors"
          style={{ borderColor: "var(--line)" }}
        >
          <Link
            href="/"
            className="text-xs font-bold tracking-wider hover:text-orange-500 transition-colors"
            style={{ color: "var(--text)" }}
          >
            {t.home || "მთავარი"}
          </Link>
          <Link
            href="/catalog"
            className="text-xs font-bold tracking-wider hover:text-orange-500 transition-colors"
            style={{ color: "var(--text)" }}
          >
            {t.catalog || "კატეგორია"}
          </Link>
          <Link
            href="/info/contact"
            className="text-xs font-bold tracking-wider hover:text-orange-500 transition-colors"
            style={{ color: "var(--text)" }}
          >
            {t.contact || "კონტაქტი"}
          </Link>
        </nav>
      </header>

      <SettingsPanel
        open={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </>
  );
}
