import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, Truck, ShieldCheck, CreditCard } from "lucide-react";
import { PRODUCTS, TYPE_LABELS, getCategory, getProduct, getRelated } from "@/data/products";
import { STORE, formatIQD, whatsappLink } from "@/data/store";
import ProductGallery from "@/components/ProductGallery";
import ProductBuyBox from "@/components/ProductBuyBox";
import ProductCard from "@/components/ProductCard";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return { title: "المنتج غير موجود" };
  return {
    title: `${p.name} – ${formatIQD(p.price)}`,
    description: p.description,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { images: [{ url: p.images[0] }] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const cat = getCategory(p.category);
  const related = getRelated(p);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    image: p.images.map((i) => `${STORE.siteUrl}${i}`),
    description: p.description,
    brand: { "@type": "Brand", name: p.brand },
    offers: {
      "@type": "Offer",
      priceCurrency: "IQD",
      price: p.price,
      url: `${STORE.siteUrl}/products/${p.slug}`,
      seller: { "@type": "Organization", name: STORE.nameEn },
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="مسار التنقل" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
        <Link href="/" className="hover:text-[#1d6bff]">الرئيسية</Link>
        <ChevronLeft size={14} />
        <Link href="/products" className="hover:text-[#1d6bff]">المنتجات</Link>
        {cat && (
          <>
            <ChevronLeft size={14} />
            <Link href={`/categories/${cat.slug}`} className="hover:text-[#1d6bff]">{cat.nameEn}</Link>
          </>
        )}
        <ChevronLeft size={14} />
        <span className="font-semibold text-slate-800" dir="ltr">{p.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery images={p.images} name={p.name} />

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#1d6bff]">{p.brand} {p.series}</span>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">{TYPE_LABELS[p.type]}</span>
            {p.isNew && <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">جيل حديث</span>}
          </div>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight text-[#0a1a4d]" dir="ltr" style={{ textAlign: "start" }}>{p.name}</h1>
          <p className="mt-4 text-3xl font-extrabold text-[#1d6bff]">{formatIQD(p.price)}</p>
          <p className="mt-1 text-sm font-semibold text-emerald-700">اسأل عن التوفر – يؤكد المتجر توفر الجهاز عند الطلب</p>

          <p className="mt-5 text-[15px] leading-8 text-slate-700">{p.description}</p>

          <ProductBuyBox slug={p.slug} waLink={whatsappLink(`مرحباً زورو للإلكترونيات، أريد الاستفسار عن:\n${p.name}\nالسعر: ${formatIQD(p.price)}\n${STORE.siteUrl}/products/${p.slug}`)} />

          <div className="mt-6 grid gap-3 rounded-2xl bg-slate-100 p-4 text-sm sm:grid-cols-3">
            {[
              [Truck, "توصيل سريع"],
              [CreditCard, "بيع نقد وقسط"],
              [ShieldCheck, "ضمان شهر استبدال*"],
            ].map(([I, t]) => {
              const Icon = I as typeof Truck;
              return (
                <div key={t as string} className="flex items-center gap-2 font-bold text-[#0a1a4d]">
                  <Icon size={18} className="text-[#1d6bff]" /> {t as string}
                </div>
              );
            })}
            <p className="text-xs text-slate-500 sm:col-span-3">* حسب إعلانات المتجر وعلى أجهزة محددة؛ اسأل عن الضمان الخاص بهذا الجهاز.</p>
          </div>
        </div>
      </div>

      <section className="mt-12 grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 text-xl font-extrabold text-[#0a1a4d]">المواصفات الفنية</h2>
          <dl className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {p.specs.map((s, i) => (
              <div key={s.label} className={`flex items-center justify-between gap-4 px-5 py-3.5 text-sm ${i % 2 ? "bg-white" : "bg-slate-50"}`}>
                <dt className="font-semibold text-slate-600">{s.label}</dt>
                <dd className="font-bold text-[#0a1a4d]" dir="ltr">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="mb-4 text-xl font-extrabold text-[#0a1a4d]">خيارات المنتج</h2>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-7 text-slate-700">
            هذا الموديل معروض بتهيئة واحدة كما في الإعلان ({p.specSummary}). لا توجد خيارات ألوان أو سعات إضافية متاحة حالياً؛ إن رغبت بتهيئة مختلفة اسأل المتجر مباشرة.
            {p.images.length > 1 && <> تجد أعلاه {p.images.length} صور إعلانية لهذا الجهاز.</>}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-5 text-2xl font-extrabold text-[#0a1a4d]">منتجات مشابهة</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <ProductCard key={r.slug} product={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
