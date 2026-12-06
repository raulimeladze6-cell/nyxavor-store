"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { useI18n } from "@/context/I18nContext";
import { LEGAL_SLUGS, legalPages } from "@/i18n/legalDictionary";
import { siteText } from "@/i18n/siteDictionary";
import { SITE } from "@/data/site";

const EXTRA: Record<
  string,
  {
    shop: string;
    cart: string;
    wishlist: string;
    cookies: string;
    delivery: string;
    seller: string;
    regId: string;
    vatId: string;
  }
> = {
  en: {
    shop: "Shop",
    cart: "Cart",
    wishlist: "Wishlist",
    cookies: "Cookie settings",
    delivery: "Delivery usually takes 8–50 days.",
    seller: "Seller",
    regId: "Registration no.",
    vatId: "VAT ID",
  },
  ka: {
    shop: "მაღაზია",
    cart: "კალათა",
    wishlist: "სურვილების სია",
    cookies: "ქუქიების პარამეტრები",
    delivery: "მიწოდებას ჩვეულებრივ სჭირდება 8-50 დღე.",
    seller: "გამყიდველი",
    regId: "საიდენტიფიკაციო ნომერი",
    vatId: "დღგ-ს ნომერი",
  },
  de: {
    shop: "Shop",
    cart: "Warenkorb",
    wishlist: "Wunschliste",
    cookies: "Cookie-Einstellungen",
    delivery: "Die Lieferung dauert in der Regel 8–50 Tage.",
    seller: "Anbieter",
    regId: "Registernummer",
    vatId: "USt-IdNr.",
  },
  fr: {
    shop: "Boutique",
    cart: "Panier",
    wishlist: "Liste de souhaits",
    cookies: "Paramètres des cookies",
    delivery: "La livraison prend généralement 8 à 50 jours.",
    seller: "Vendeur",
    regId: "N° d'immatriculation",
    vatId: "N° de TVA",
  },
  ru: {
    shop: "Магазин",
    cart: "Корзина",
    wishlist: "Избранное",
    cookies: "Настройки cookie",
    delivery: "Доставка обычно занимает 8–50 дней.",
    seller: "Продавец",
    regId: "Регистрационный номер",
    vatId: "Номер НДС",
  },
  es: {
    shop: "Tienda",
    cart: "Carrito",
    wishlist: "Lista de deseos",
    cookies: "Ajustes de cookies",
    delivery: "La entrega suele tardar de 8 a 50 días.",
    seller: "Vendedor",
    regId: "N.º de registro",
    vatId: "N.º de IVA",
  },
};

export default function Footer() {
  const { t, lang } = useI18n() as any;
  const x = EXTRA[lang] || EXTRA.en;
  const dict: any = (siteText as any)[lang] || siteText.en;
  const seller = SITE.seller;
  const hasSeller = !!seller.legalName.trim();

  const openSupportChat = () => {
    if (typeof window === "undefined") return;
    const crisp = (window as any).$crisp;
    if (crisp) {
      crisp.push(["do", "chat:show"]);
      crisp.push(["do", "chat:open"]);
    } else {
      // ჩატი ჩართული არ არის, რადგან თანხმობა ჯერ არ მიცემულა
      window.dispatchEvent(new Event("nyxavor-cookie-settings"));
    }
  };

  const openCookieSettings = () => {
    window.dispatchEvent(new Event("nyxavor-cookie-settings"));
  };

  const linkClass =
    "inline-block py-1 text-gray-300 transition-colors hover:text-white";

  return (
    <footer className="mt-10 bg-gray-900 px-6 py-10 text-sm text-gray-300">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 md:grid-cols-4">
        {/* ბრენდი */}
        <div className="col-span-2 md:col-span-2">
          <p className="bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-xl font-extrabold tracking-widest text-transparent">
            {SITE.name.toUpperCase()}
          </p>
          <a
            href={`mailto:${SITE.email}`}
            className="mt-2 inline-block text-gray-300 hover:text-white"
          >
            {SITE.email}
          </a>
          <p className="mt-3 max-w-xs text-xs text-gray-400">{x.delivery}</p>

          {/* გამყიდველის რეკვიზიტები (ჩანს მხოლოდ შევსებისას) */}
          {hasSeller && (
            <address className="mt-4 text-xs not-italic leading-relaxed text-gray-400">
              <span className="font-semibold text-gray-300">{x.seller}:</span>{" "}
              {seller.legalName}
              {seller.address && (
                <>
                  <br />
                  {seller.address}
                </>
              )}
              {seller.registrationId && (
                <>
                  <br />
                  {x.regId}: {seller.registrationId}
                </>
              )}
              {seller.vatId && (
                <>
                  <br />
                  {x.vatId}: {seller.vatId}
                </>
              )}
            </address>
          )}
        </div>

        {/* მაღაზია */}
        <div>
          <p className="mb-3 font-semibold text-white">{x.shop}</p>
          <ul className="space-y-1">
            <li>
              <Link href="/" className={linkClass}>
                {dict.home || "Home"}
              </Link>
            </li>
            <li>
              <Link href="/catalog" className={linkClass}>
                {dict.catalog || "Catalog"}
              </Link>
            </li>
            <li>
              <Link href="/cart" className={linkClass}>
                {x.cart}
              </Link>
            </li>
            <li>
              <Link href="/wishlist" className={linkClass}>
                {x.wishlist}
              </Link>
            </li>
          </ul>
        </div>

        {/* დახმარება */}
        <div>
          <p className="mb-3 font-semibold text-white">{t("help")}</p>
          <ul className="space-y-1">
            <li>
              <button
                onClick={openSupportChat}
                className="inline-flex items-center gap-2 py-1 text-left font-medium text-pink-400 transition-colors hover:text-pink-300"
              >
                <MessageCircle className="h-4 w-4" />
                {t("help")}
              </button>
            </li>
            {LEGAL_SLUGS.map((slug) => (
              <li key={slug}>
                <Link href={`/info/${slug}`} className={linkClass}>
                  {(legalPages[slug]?.title as any)?.[lang] ||
                    legalPages[slug]?.title["en"] ||
                    t(slug)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ქვედა ზოლი */}
      <div className="mx-auto mt-8 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-gray-800 pt-6 text-xs text-gray-400 sm:flex-row">
        <p className="text-center sm:text-left">{t("footer")}</p>
        <button
          onClick={openCookieSettings}
          className="underline transition-colors hover:text-white"
        >
          {x.cookies}
        </button>
      </div>
    </footer>
  );
}
