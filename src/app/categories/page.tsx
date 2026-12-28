import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CATEGORIES, productsByCategory } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import CategoryCard from "@/components/CategoryCard";

export const metadata: Metadata = {
  title: "التصنيفات",
  description: "تصنيفات زورو للإلكترونيات: Dell Latitude وHP ProBook وLenovo ThinkPad وDell Precision.",
  alternates: { canonical: "/categories" },
};

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold text-[#0a1a4d]">التصنيفات</h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">
          التصنيفات مبنية على الأجهزة الموجودة فعلياً في المتجر. لكل تصنيف قسم مستقل بصوره ومنتجاته أدناه.
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map((c) => (
          <CategoryCard key={c.slug} category={c} />
        ))}
      </div>

      {CATEGORIES.map((c) => {
        const list = productsByCategory(c.slug);
        return (
          <section key={c.slug} id={c.slug} className="scroll-mt-40 pt-16">
            <div className="relative mb-7 overflow-hidden rounded-3xl bg-gradient-to-l from-[#06102e] to-[#0d3aa8] text-white">
              <div className="relative z-10 max-w-2xl p-7 sm:p-9">
                <p className="text-sm font-bold text-amber-300">{list.length} منتج</p>
                <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">{c.name}</h2>
                <p className="mt-3 text-sm leading-7 text-blue-100">{c.description}</p>
                <Link href={`/categories/${c.slug}`} className="mt-5 inline-block rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-extrabold text-[#0a1a4d] hover:bg-amber-300">
                  صفحة التصنيف مع التصفية
                </Link>
              </div>
              <div className="absolute inset-y-0 end-0 hidden w-1/3 md:block">
                <Image src={`/products/${String(c.cover).padStart(3, "0")}.jpg`} alt="" fill sizes="30vw" className="object-cover object-top opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0d3aa8] to-transparent rtl:bg-gradient-to-r" />
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {list.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
