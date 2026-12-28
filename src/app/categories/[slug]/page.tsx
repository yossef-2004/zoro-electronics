import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { CATEGORIES, getCategory, productsByCategory } from "@/data/products";
import ProductsExplorer from "@/components/ProductsExplorer";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) return { title: "التصنيف غير موجود" };
  return { title: c.name, description: c.description, alternates: { canonical: `/categories/${c.slug}` } };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) notFound();
  const count = productsByCategory(c.slug).length;
  const covers = productsByCategory(c.slug).flatMap((p) => p.images).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <nav aria-label="مسار التنقل" className="mb-5 flex items-center gap-1.5 text-sm text-slate-500">
        <Link href="/" className="hover:text-[#1d6bff]">الرئيسية</Link>
        <ChevronLeft size={14} />
        <Link href="/categories" className="hover:text-[#1d6bff]">التصنيفات</Link>
        <ChevronLeft size={14} />
        <span className="font-semibold text-slate-800">{c.nameEn}</span>
      </nav>

      <header className="relative mb-9 overflow-hidden rounded-3xl bg-gradient-to-l from-[#06102e] to-[#0d3aa8] p-7 text-white sm:p-9">
        <div className="relative z-10 max-w-2xl">
          <p className="text-sm font-bold text-amber-300">{count} منتج</p>
          <h1 className="mt-1 text-3xl font-extrabold">{c.name}</h1>
          <p className="mt-3 text-sm leading-7 text-blue-100">{c.description}</p>
        </div>
        <div className="absolute inset-y-0 end-0 hidden w-1/2 gap-3 p-4 md:flex md:justify-end">
          {covers.map((src, i) => (
            <div key={src} className={`relative aspect-[4/5] h-full overflow-hidden rounded-xl bg-[#071236] ring-1 ring-white/20 ${i === 1 ? "translate-y-3" : "-translate-y-2"}`}>
              <Image src={src} alt="" fill sizes="15vw" className="object-contain" />
            </div>
          ))}
        </div>
      </header>

      <ProductsExplorer initial={{}} fixedCategory={c.slug} />
    </div>
  );
}
