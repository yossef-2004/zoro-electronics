import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Cairo } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Toast from "@/components/Toast";
import { STORE } from "@/data/store";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(STORE.siteUrl),
  title: {
    default: "زورو للإلكترونيات | Zoro Electronics – لابتوبات Dell وHP وLenovo",
    template: "%s | زورو للإلكترونيات – Zoro Electronics",
  },
  description:
    "متجر زورو للإلكترونيات (Zoro Electronics): لابتوبات Dell Latitude وHP ProBook وLenovo ThinkPad بمواصفات واضحة وأسعار بالدينار العراقي، اطلب عبر واتساب بسهولة.",
  keywords: ["زورو للإلكترونيات", "Zoro Electronics", "لابتوب", "Dell Latitude", "HP ProBook", "ThinkPad", "بغداد", "الكرادة"],
  openGraph: {
    type: "website",
    locale: "ar_IQ",
    siteName: "زورو للإلكترونيات – Zoro Electronics",
    images: [{ url: "/products/008.jpg" }],
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#0a1a4d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.className} flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased`}>
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <Toast />
        </CartProvider>
      </body>
    </html>
  );
}
