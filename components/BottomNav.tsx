"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Grid, Heart, ShoppingBag, User } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export default function BottomNav() {
  const pathname = usePathname();
  const cartContext = useCart() as any;
  const items = cartContext?.items || [];
  const totalItems = items.reduce(
    (acc: number, item: any) => acc + (item.quantity || 1),
    0,
  );

  const { wishlist } = useWishlist();

  const navItems = [
    { label: "მთავარი", href: "/", icon: Home },
    { label: "კატალოგი", href: "/catalog", icon: Grid },
    {
      label: "სურვილები",
      href: "/wishlist",
      icon: Heart,
      badge: wishlist.length,
    },
    { label: "კალათა", href: "/cart", icon: ShoppingBag, badge: totalItems },
    { label: "პროფილი", href: "/profile", icon: User },
  ];

  return (
    <div
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t backdrop-blur-md transition-colors"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--line)",
      }}
    >
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex flex-col items-center justify-center w-full h-full text-[10px] font-bold transition-all ${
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
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
