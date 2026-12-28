import type { Metadata } from "next";
import ProductsExplorer from "@/components/ProductsExplorer";

export const metadata: Metadata = {
  title: "جميع المنتجات",
  description: "تصفح جميع لابتوبات زورو للإلكترونيات من Dell وHP وLenovo مع بحث وتصفية حسب التصنيف والسعر ونوع الجهاز.",
  alternates: { canonical: "/products" },
};

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function ProductsPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const initial = { q: one(sp.q), cat: one(sp.cat), type: one(sp.type), cpu: one(sp.cpu), price: one(sp.price), sort: one(sp.sort) };
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold text-[#0a1a4d]">جميع المنتجات</h1>
        <p className="mt-2 text-sm text-slate-600">ابحث بالاسم أو الموديل، ثم صفِّ النتائج حسب التصنيف والسعر ونوع الجهاز والمعالج.</p>
      </header>
      <ProductsExplorer key={JSON.stringify(initial)} initial={initial} />
    </div>
  );
}
