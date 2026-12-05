"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Grid,
  Heart,
  ShoppingBag,
  User,
  MessageCircle,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useI18n } from "@/context/I18nContext";

// ქვედა მენიუს ეტიკეტები. თუ ენა აქ არ არის, ინგლისური ჩანს.
const LABELS: Record<
  string,
  {
    home: string;
    catalog: string;
    wishlist: string;
    cart: string;
    profile: string;
    chat: string;
  }
> = {
  en: {
    home: "Home",
    catalog: "Catalog",
    wishlist: "Wishlist",
    cart: "Cart",
    profile: "Profile",
    chat: "Chat",
  },
  ka: {
    home: "მთავარი",
    catalog: "კატალოგი",
    wishlist: "სურვილები",
    cart: "კალათა",
    profile: "პროფილი",
    chat: "ჩატი",
  },
  ru: {
    home: "Главная",
    catalog: "Каталог",
    wishlist: "Избранное",
    cart: "Корзина",
    profile: "Профиль",
    chat: "Чат",
  },
  de: {
    home: "Start",
    catalog: "Katalog",
    wishlist: "Wünsche",
    cart: "Warenkorb",
    profile: "Profil",
    chat: "Chat",
  },
  es: {
    home: "Inicio",
    catalog: "Catálogo",
    wishlist: "Deseos",
    cart: "Carrito",
    profile: "Perfil",
    chat: "Chat",
  },
  fr: {
    home: "Accueil",
    catalog: "Catalogue",
    wishlist: "Souhaits",
    cart: "Panier",
    profile: "Profil",
    chat: "Chat",
  },
  ar: {
    home: "الرئيسية",
    catalog: "الفئات",
    wishlist: "الأمنيات",
    cart: "السلة",
    profile: "حسابي",
    chat: "الدعم",
  },
};

export default function BottomNav() {
  const pathname = usePathname();
  const { lang } = useI18n() as any;
  const l = LABELS[lang] || LABELS.en;

  const cartContext = useCart() as any;
  const items = cartContext?.items || [];
  const totalItems = items.reduce(
    (acc: number, item: any) => acc + (item.quantity || 1),
    0,
  );

  const { wishlist } = useWishlist();

  const navItems = [
    { label: l.home, href: "/", icon: Home },
    { label: l.catalog, href: "/catalog", icon: Grid },
    {
      label: l.wishlist,
      href: "/wishlist",
      icon: Heart,
      badge: wishlist.length,
    },
    { label: l.cart, href: "/cart", icon: ShoppingBag, badge: totalItems },
    { label: l.profile, href: "/profile", icon: User },
  ];

  // ჩატის გახსნა: თუ ჩატი ჩატვირთულია, ვაჩვენებთ და ვხსნით.
  // თუ ქუქიებზე თანხმობა ჯერ არ მიცემულა, ჩატი არ არის და ბანერი ამოდის.
  const openChat = () => {
    if (typeof window === "undefined") return;
    const crisp = (window as any).$crisp;
    if (crisp) {
      crisp.push(["do", "chat:show"]);
      crisp.push(["do", "chat:open"]);
    } else {
      window.dispatchEvent(new Event("nyxavor-cookie-settings"));
    }
  };

  const baseItemClass =
    "relative flex flex-col items-center justify-center flex-1 min-w-0 h-full text-[9px] font-bold transition-all";

  return (
    <nav
      aria-label="Main"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t backdrop-blur-md transition-colors"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--line)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <div className="flex items-center justify-around h-16 px-0.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`${baseItemClass} ${
                isActive
                  ? "text-orange-500 scale-105"
                  : "opacity-60 hover:opacity-100"
              }`}
              style={{ color: isActive ? "#f97316" : "var(--text)" }}
            >
              <div className="relative">
                <Icon className="w-5 h-5 mb-0.5" />
                {!!item.badge && item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-red-500 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center border-2 border-white dark:border-[#121214]">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="max-w-full truncate px-0.5">{item.label}</span>
            </Link>
          );
        })}

        {/* ჩატის ღილაკი */}
        <button
          type="button"
          onClick={openChat}
          className={`${baseItemClass} opacity-60 hover:opacity-100`}
          style={{ color: "var(--text)" }}
        >
          <MessageCircle className="w-5 h-5 mb-0.5" />
          <span className="max-w-full truncate px-0.5">{l.chat}</span>
        </button>
      </div>
    </nav>
  );
}
