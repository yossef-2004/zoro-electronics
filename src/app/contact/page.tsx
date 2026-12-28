import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { STORE, whatsappLink } from "@/data/store";
import { FacebookIcon, TikTokIcon, WhatsAppIcon } from "@/components/icons";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "تواصل معنا",
  description: "تواصل مع زورو للإلكترونيات عبر الهاتف 0773 380 7200 أو واتساب أو البريد الإلكتروني.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const cards = [
    { href: `tel:${STORE.phoneTel}`, icon: <Phone size={22} />, title: "اتصال مباشر", text: STORE.phoneLocal, ltr: true, color: "bg-[#1d6bff]" },
    { href: whatsappLink("مرحباً زورو للإلكترونيات"), icon: <WhatsAppIcon className="h-6 w-6" />, title: "واتساب", text: STORE.phoneIntl, ltr: true, color: "bg-[#25d366]", ext: true },
    { href: `mailto:${STORE.email}`, icon: <Mail size={22} />, title: "البريد الإلكتروني", text: STORE.email, ltr: true, color: "bg-amber-500" },
    { href: STORE.facebook, icon: <FacebookIcon className="h-6 w-6" />, title: "فيسبوك", text: "صفحة زورو على فيسبوك", color: "bg-[#1877f2]", ext: true },
    { href: STORE.tiktok, icon: <TikTokIcon className="h-6 w-6" />, title: "تيك توك", text: "@nooraldin1", ltr: true, color: "bg-black", ext: true },
  ];
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold text-[#0a1a4d]">تواصل معنا</h1>
        <p className="mt-2 text-sm text-slate-600">نرد على استفساراتك عبر الهاتف وواتساب. اختر الطريقة الأنسب لك.</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map((c) => (
          <a
            key={c.title}
            href={c.href}
            {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <span className={`grid h-12 w-12 place-items-center rounded-xl text-white ${c.color}`}>{c.icon}</span>
            <span className="mt-3 font-extrabold text-[#0a1a4d]">{c.title}</span>
            <span className="mt-1 break-all text-xs text-slate-600" dir={c.ltr ? "ltr" : undefined}>{c.text}</span>
          </a>
        ))}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-extrabold text-[#0a1a4d]">أرسل لنا رسالة عبر واتساب</h2>
          <p className="mt-1 text-sm text-slate-600">اكتب رسالتك وسنفتح لك واتساب برسالة جاهزة لتراجعها وترسلها بنفسك.</p>
          <ContactForm />
        </section>
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-extrabold text-[#0a1a4d]">معلومات المتجر</h2>
          <ul className="mt-5 grid gap-4 text-sm">
            <li className="flex items-start gap-3"><MapPin className="mt-0.5 shrink-0 text-[#1d6bff]" size={20} /><span><b>العنوان:</b><br />{STORE.address}</span></li>
            <li className="flex items-start gap-3"><Phone className="mt-0.5 shrink-0 text-[#1d6bff]" size={20} />
              <span><b>الهاتف:</b><br />
                <a href={`tel:${STORE.phoneTel}`} dir="ltr" className="hover:text-[#1d6bff]">{STORE.phoneLocal}</a> ({STORE.phoneIntl})<br />
                <a href={`tel:${STORE.phone2Tel}`} dir="ltr" className="hover:text-[#1d6bff]">{STORE.phone2}</a>
              </span>
            </li>
            <li className="flex items-start gap-3"><Mail className="mt-0.5 shrink-0 text-[#1d6bff]" size={20} /><span><b>البريد:</b><br /><a href={`mailto:${STORE.email}`} dir="ltr" className="hover:text-[#1d6bff]">{STORE.email}</a></span></li>
          </ul>
        </section>
      </div>
    </div>
  );
}
