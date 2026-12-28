import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { STORE, whatsappLink } from "@/data/store";
import { CATEGORIES } from "@/data/products";
import { FacebookIcon, LogoMark, TikTokIcon, WhatsAppIcon } from "./icons";

export default function Footer() {
  return (
    <footer className="mt-20 bg-[#06102e] text-blue-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark className="h-11 w-11" />
            <div className="leading-tight">
              <div className="text-lg font-extrabold text-white" dir="ltr">
                ZORO <span className="text-[#5b9bff]">Electronics</span>
              </div>
              <div className="text-xs text-blue-200">{STORE.nameAr}</div>
            </div>
          </div>
          <p className="mt-4 text-sm leading-7 text-blue-200/90">
            متجر متخصص ببيع أجهزة اللابتوب (Dell وHP وLenovo) بمواصفات واضحة وأسعار بالدينار العراقي، مع توصيل وبيع نقد وقسط حسب إعلانات المتجر.
          </p>
          <div className="mt-5 flex gap-2">
            <a href={STORE.facebook} target="_blank" rel="noopener noreferrer" aria-label="فيسبوك" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-[#1877f2]">
              <FacebookIcon className="h-5 w-5" />
            </a>
            <a href={STORE.tiktok} target="_blank" rel="noopener noreferrer" aria-label="تيك توك" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-black">
              <TikTokIcon className="h-5 w-5" />
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="واتساب" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-[#25d366]">
              <WhatsAppIcon className="h-5 w-5" />
            </a>
            <a href={`tel:${STORE.phoneTel}`} aria-label="اتصال مباشر" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-[#1d6bff]">
              <Phone size={18} />
            </a>
            <a href={`mailto:${STORE.email}`} aria-label="البريد الإلكتروني" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-amber-500">
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-base font-bold text-white">روابط سريعة</h3>
          <ul className="grid gap-2.5 text-sm">
            {[
              ["/", "الرئيسية"],
              ["/products", "جميع المنتجات"],
              ["/categories", "التصنيفات"],
              ["/gallery", "معرض الصور"],
              ["/cart", "سلة المشتريات"],
              ["/about", "من نحن"],
              ["/contact", "تواصل معنا"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="transition hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-base font-bold text-white">التصنيفات</h3>
          <ul className="grid gap-2.5 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/categories/${c.slug}`} className="transition hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-base font-bold text-white">معلومات التواصل</h3>
          <ul className="grid gap-3 text-sm">
            <li className="flex items-start gap-2">
              <Phone size={16} className="mt-1 shrink-0" />
              <span>
                <a href={`tel:${STORE.phoneTel}`} dir="ltr" className="hover:text-white">{STORE.phoneLocal}</a>
                <br />
                <a href={`tel:${STORE.phone2Tel}`} dir="ltr" className="hover:text-white">{STORE.phone2}</a>
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Mail size={16} className="mt-1 shrink-0" />
              <a href={`mailto:${STORE.email}`} dir="ltr" className="break-all hover:text-white">{STORE.email}</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-1 shrink-0" />
              <span>{STORE.address}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-blue-300">
        © {new Date().getFullYear()} {STORE.nameAr} – Zoro Electronics. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}
