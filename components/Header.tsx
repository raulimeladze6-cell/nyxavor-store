"use client";

import { useState } from "react";
import Link from "next/link";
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
import AuthModal from "@/components/AuthModal";
import { useI18n } from "@/context/I18nContext";
import { siteText } from "@/i18n/siteDictionary";

export default function Header() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const cartContext = useCart() as any;
  const items = cartContext?.items || [];
  const totalItems = items.reduce(
    (acc: number, item: any) => acc + (item.quantity || 1),
    0,
  );

  const { wishlist } = useWishlist();

  const auth = useAuth() as any;
  const user = auth?.user || auth?.currentUser || null;

  const { lang } = useI18n() as any;
  const t: any = (siteText as any)[lang] || siteText.en;

  return (
    <>
      <header
        className="sticky top-0 z-40 w-full border-b transition-colors shadow-sm"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--line)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-black tracking-wider text-orange-600 dark:text-orange-500 uppercase">
              NYXAVOR
            </span>
            <span className="text-[10px] bg-orange-500 text-white font-bold px-1.5 py-0.5 rounded tracking-wide uppercase">
              STORE
            </span>
          </Link>

          {/* SEARCH BAR */}
          <div className="flex-1 max-w-md mx-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder={t.search || "მოძებნე პროდუქტი..."}
                className="w-full pl-9 pr-4 py-2 text-xs rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 border-none transition-all"
                style={{
                  backgroundColor: "var(--surface-2)",
                  color: "var(--text)",
                }}
              />
            </div>
          </div>

          {/* ACTIONS */}
          <div className="flex items-center gap-2">
            {/* USER PROFILE */}
            {user ? (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  href="/profile"
                  className="flex items-center gap-1.5 py-1.5 px-3 rounded-xl text-xs font-semibold hover:opacity-80 transition"
                  style={{
                    backgroundColor: "var(--surface-2)",
                    color: "var(--text)",
                  }}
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
                  style={{
                    backgroundColor: "var(--surface-2)",
                    color: "var(--text)",
                  }}
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => auth.openAuth("login")}
                className="flex items-center gap-1.5 py-2 px-3 rounded-xl transition text-xs font-bold bg-orange-500 hover:bg-orange-600 text-white shadow-sm"
              >
                <User className="w-4 h-4" />
                <span className="hidden sm:inline">შესვლა / რეგისტრაცია</span>
              </button>
            )}

            {/* WISHLIST BUTTON */}
            <Link
              href="/wishlist"
              className="relative p-2.5 rounded-xl transition"
              style={{
                backgroundColor: "var(--surface-2)",
                color: "var(--text)",
              }}
              title="სურვილების სია"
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
              className="p-2.5 rounded-xl transition"
              style={{
                backgroundColor: "var(--surface-2)",
                color: "var(--text)",
              }}
            >
              <Settings className="w-5 h-5" />
            </button>

            {/* CART */}
            <Link
              href="/cart"
              className="relative p-2.5 rounded-xl bg-orange-500 text-white hover:bg-orange-600 transition shadow-sm"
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
            href="/wheel"
            className="text-xs font-bold tracking-wider text-orange-500 hover:opacity-80 transition-colors flex items-center gap-1"
          >
            <span>ბორბლის დატრიალება 🎁</span>
          </Link>
          <Link
            href="/flash-sale"
            className="text-xs font-bold tracking-wider hover:text-orange-500 transition-colors"
            style={{ color: "var(--text)" }}
          >
            {t.flashSale || "ფასდაკლებები 🔥"}
          </Link>
          <Link
            href="/contact"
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

      <AuthModal />
    </>
  );
}
