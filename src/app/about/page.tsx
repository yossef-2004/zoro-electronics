import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CATEGORIES, PRODUCTS } from "@/data/products";
import { STORE } from "@/data/store";

export const metadata: Metadata = {
  title: "من نحن",
  description: "تعرّف على زورو للإلكترونيات (Zoro Electronics) – متجر لابتوبات في الكرادة، بغداد.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-sm font-bold text-[#1d6bff]">من نحن</p>
          <h1 className="mt-1 text-3xl font-extrabold text-[#0a1a4d] sm:text-4xl">{STORE.nameAr} – Zoro Electronics</h1>
          <p className="mt-5 text-[15px] leading-8 text-slate-700">
            زورو للإلكترونيات متجر في بغداد (الكرادة – شارع الصناعة – مجمع المجداف) متخصص بأجهزة اللابتوب من علامات Dell وHP وLenovo، ويعرض في موقعه {PRODUCTS.length} جهازاً موزعاً على {CATEGORIES.length} تصنيفات، لكل جهاز مواصفاته الفنية وسعره المعلن بالدينار العراقي.
          </p>
          <p className="mt-4 text-[15px] leading-8 text-slate-700">
            تذكر إعلانات المتجر أن الأجهزة تُباع نقداً أو بالقسط مع توصيل سريع، وأن بعضها يأتي بضمان شهر استبدال. نعتمد في هذا الموقع على صور الإعلانات الأصلية للمتجر كما هي، ونحرص على وضوح المعلومات وسهولة الطلب عبر واتساب.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/products" className="rounded-xl bg-[#1d6bff] px-6 py-3 font-bold text-white hover:bg-[#0f55d6]">تصفح المنتجات</Link>
            <Link href="/contact" className="rounded-xl border border-slate-200 bg-white px-6 py-3 font-bold text-[#0a1a4d] hover:border-[#1d6bff]">تواصل معنا</Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {["/products/007.jpg", "/products/013.jpg"].map((s, i) => (
            <div key={s} className={`relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#071236] shadow-xl ${i ? "translate-y-6" : ""}`}>
              <Image src={s} alt="إعلان جهاز من زورو للإلكترونيات" fill sizes="(min-width:1024px) 22vw, 45vw" className="object-contain" />
            </div>
          ))}
        </div>
      </div>

      <section className="mt-20 grid gap-5 md:grid-cols-3">
        {[
          ["ما نبيعه", "لابتوبات أعمال ودراسة من Dell Latitude وHP ProBook وLenovo ThinkPad، ومحطة العمل Dell Precision."],
          ["كيف نخدمك", "تصفح، أضف إلى السلة، ثم أرسل طلبك عبر واتساب برسالة جاهزة تتضمن كل التفاصيل."],
          ["أين نجدنا", `${STORE.address}. اتصل بنا على ${STORE.phoneLocal}.`],
        ].map(([t, d]) => (
          <div key={t} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-extrabold text-[#0a1a4d]">{t}</h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">{d}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
