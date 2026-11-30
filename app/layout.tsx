import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { I18nProvider } from "@/context/I18nContext";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DemoBanner from "@/components/DemoBanner";
import AuthModal from "@/components/AuthModal";
import SocialProofPopup from "@/components/SocialProofPopup";
import { SITE } from "@/data/site";
import { Analytics } from "@vercel/analytics/react";
import BottomNav from "../components/BottomNav";

export const metadata: Metadata = {
  title: {
    default: "Nyxavor Store | Trending products at great prices",
    template: "%s | Nyxavor Store",
  },
  description:
    "Trending products across electronics, home, beauty, fashion and more at Nyxavor Store.",
  keywords: [
    "Nyxavor",
    "Online Store",
    "Batumi",
    "Shopping",
    "Discounts",
    "Electronics",
  ],
  authors: [{ name: "Nyxavor Empire" }],
  metadataBase: new URL("https://nyxavor-store.vercel.app"),
  robots: SITE.demo ? { index: false, follow: false } : undefined,

  // Open Graph (Facebook, Messenger, WhatsApp, Instagram, Telegram)
  openGraph: {
    title: "Nyxavor Store | Trending products at great prices",
    description:
      "Discover exclusive deals, discounts, and high-quality trending products at Nyxavor Store!",
    url: "https://nyxavor-store.vercel.app",
    siteName: "Nyxavor Store",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Nyxavor Store Showcase",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  // Twitter / X Card
  twitter: {
    card: "summary_large_image",
    title: "Nyxavor Store | Trending products at great prices",
    description:
      "Discover exclusive deals and trending products at Nyxavor Store!",
    images: ["/og-image.jpg"],
  },

  // Favicon & Icons
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <Script
          id="theme-script"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("nyxavor-theme");if(t!=="dark"&&t!=="comfort"&&t!=="light"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`,
          }}
        />
      </head>
      <body className="pb-16 md:pb-0">
        <I18nProvider>
          <AuthProvider>
            <CartProvider>
              <WishlistProvider>
                <DemoBanner />
                <Header />
                <main className="min-h-screen">{children}</main>
                <Footer />
                <BottomNav />
                <AuthModal />
                <SocialProofPopup />
                <Analytics />
                <SpeedInsights />

                {/* Crisp Live Chat */}
                <Script id="crisp-widget" strategy="afterInteractive">
                  {`
                    window.$crisp=[];
                    window.CRISP_WEBSITE_ID="e724fa4f-4de8-4f02-a148-a1b276d5de18";
                    (function(){
                      d=document;
                      s=d.createElement("script");
                      s.src="https://client.crisp.chat/l.js";
                      s.async=1;
                      d.getElementsByTagName("head")[0].appendChild(s);
                    })();
                  `}
                </Script>
              </WishlistProvider>
            </CartProvider>
          </AuthProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
