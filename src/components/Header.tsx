"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Mail, MapPin, Menu, Phone, Search, ShoppingCart, X } from "lucide-react";
import { useCart } from "@/lib/cart";
import { STORE, whatsappLink } from "@/data/store";
import { FacebookIcon, LogoMark, TikTokIcon, WhatsAppIcon } from "./icons";

const NAV = [
  { href: "/", label: "الرئيسية" },
  { href: "/products", label: "جميع المنتجات" },
  { href: "/categories", label: "التصنيفات" },
  { href: "/gallery", label: "معرض الصور" },
  { href: "/about", label: "من نحن" },
  { href: "/contact", label: "تواصل معنا" },
];

export default function Header() {
  const pathname = usePathname();
  const { count, ready } = useCart();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 shadow-sm">
      {/* الشريط العلوي */}
      <div className="hidden bg-[#06102e] text-[13px] text-blue-100 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2">
          <div className="flex items-center gap-5">
            <a href={`tel:${STORE.phoneTel}`} className="flex items-center gap-1.5 hover:text-white">
              <Phone size={14} />
              <span dir="ltr">{STORE.phoneLocal}</span>
            </a>
            <a href={`mailto:${STORE.email}`} className="flex items-center gap-1.5 hover:text-white">
              <Mail size={14} />
              <span dir="ltr">{STORE.email}</span>
            </a>
            <span className="flex items-center gap-1.5">
              <MapPin size={14} />
              {STORE.address}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a href={STORE.facebook} target="_blank" rel="noopener noreferrer" aria-label="فيسبوك" className="hover:text-white">
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a href={STORE.tiktok} target="_blank" rel="noopener noreferrer" aria-label="تيك توك" className="hover:text-white">
              <TikTokIcon className="h-4 w-4" />
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="واتساب" className="hover:text-white">
              <WhatsAppIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* الشريط الرئيسي */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-slate-700 lg:hidden"
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>

          <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <LogoMark className="h-10 w-10" />
            <span className="leading-tight">
              <span className="block text-lg font-extrabold tracking-tight text-[#0a1a4d]" dir="ltr">
                ZORO <span className="text-[#1d6bff]">Electronics</span>
              </span>
              <span className="block text-[11px] font-semibold text-slate-500">زورو للإلكترونيات</span>
            </span>
          </Link>

          <form action="/products" method="get" role="search" className="mx-2 hidden flex-1 md:flex" aria-label="بحث عن المنتجات">
            <div className="relative w-full max-w-xl">
              <input
                type="search"
                name="q"
                placeholder="ابحث عن لابتوب… مثال: Latitude 5590"
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pe-4 ps-12 text-sm outline-none transition focus:border-[#1d6bff] focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
              <button
                type="submit"
                aria-label="بحث"
                className="absolute inset-y-1 start-1 grid w-10 place-items-center rounded-lg bg-[#1d6bff] text-white transition hover:bg-[#0f55d6]"
              >
                <Search size={18} />
              </button>
            </div>
          </form>

          <div className="ms-auto flex items-center gap-2">
            <a
              href={whatsappLink("مرحباً زورو للإلكترونيات، أريد الاستفسار عن منتج.")}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-xl bg-[#25d366] px-3.5 py-2.5 text-sm font-bold text-white transition hover:bg-[#1db955] xl:flex"
            >
              <WhatsAppIcon className="h-4 w-4" />
              واتساب
            </a>
            <Link
              href="/cart"
              className="relative flex h-11 items-center gap-2 rounded-xl bg-[#0a1a4d] px-4 text-sm font-bold text-white transition hover:bg-[#13286e]"
              aria-label={`سلة المشتريات${ready ? ` (${count} منتج)` : ""}`}
            >
              <ShoppingCart size={19} />
              <span className="hidden sm:inline">السلة</span>
              {ready && count > 0 && (
                <span className="absolute -end-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-amber-400 px-1 text-[11px] font-extrabold text-[#0a1a4d]">
                  {count}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* التنقل — سطح المكتب */}
        <nav className="hidden border-t border-slate-100 lg:block" aria-label="التنقل الرئيسي">
          <ul className="mx-auto flex max-w-7xl items-center gap-1 px-4">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className={`relative block px-4 py-3 text-sm font-semibold transition ${
                    isActive(n.href) ? "text-[#1d6bff]" : "text-slate-700 hover:text-[#1d6bff]"
                  }`}
                >
                  {n.label}
                  {isActive(n.href) && <span className="absolute inset-x-3 bottom-0 h-0.5 rounded bg-[#1d6bff]" />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* التنقل — الهاتف */}
        {open && (
          <div className="border-t border-slate-100 bg-white px-4 pb-4 lg:hidden">
            <form action="/products" method="get" role="search" className="relative my-3 md:hidden">
              <input
                type="search"
                name="q"
                placeholder="ابحث عن منتج…"
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pe-4 ps-12 text-sm outline-none focus:border-[#1d6bff]"
              />
              <button type="submit" aria-label="بحث" className="absolute inset-y-1 start-1 grid w-10 place-items-center rounded-lg bg-[#1d6bff] text-white">
                <Search size={18} />
              </button>
            </form>
            <ul className="grid gap-1">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg px-3 py-2.5 text-sm font-semibold ${
                      isActive(n.href) ? "bg-blue-50 text-[#1d6bff]" : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={`tel:${STORE.phoneTel}`} className="mt-1 flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-700">
                  <Phone size={16} /> <span dir="ltr">{STORE.phoneLocal}</span>
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
