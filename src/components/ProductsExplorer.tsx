"use client";

import { useMemo, useState } from "react";
import { PackageSearch, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { CATEGORIES, PRODUCTS, TYPE_LABELS, type ProductType } from "@/data/products";
import ProductCard from "./ProductCard";

export interface InitialFilters {
  q?: string;
  cat?: string;
  type?: string;
  cpu?: string;
  price?: string;
  sort?: string;
}

const PRICE_RANGES: { key: string; label: string; min: number; max: number }[] = [
  { key: "all", label: "كل الأسعار", min: 0, max: Infinity },
  { key: "u250", label: "حتى 250,000", min: 0, max: 250000 },
  { key: "250-320", label: "250,000 – 320,000", min: 250000, max: 320000 },
  { key: "320-400", label: "320,000 – 400,000", min: 320000, max: 400000 },
  { key: "o400", label: "أكثر من 400,000", min: 400000, max: Infinity },
];

const norm = (s: string) => s.toLowerCase().replace(/[\s\-_.]+/g, "");

export default function ProductsExplorer({ initial, fixedCategory }: { initial: InitialFilters; fixedCategory?: string }) {
  const [q, setQ] = useState(initial.q ?? "");
  const [cat, setCat] = useState(fixedCategory ?? initial.cat ?? "all");
  const [type, setType] = useState(initial.type ?? "all");
  const [cpu, setCpu] = useState(initial.cpu ?? "all");
  const [price, setPrice] = useState(initial.price ?? "all");
  const [sort, setSort] = useState(initial.sort ?? "default");
  const [showFilters, setShowFilters] = useState(false);

  const results = useMemo(() => {
    const range = PRICE_RANGES.find((r) => r.key === price) ?? PRICE_RANGES[0];
    const tokens = q.trim().split(/\s+/).map(norm).filter(Boolean);
    const list = PRODUCTS.filter((p) => {
      if (cat !== "all" && p.category !== cat) return false;
      if (type !== "all" && p.type !== type) return false;
      if (cpu !== "all" && p.cpu !== cpu) return false;
      if (p.price < range.min || p.price > range.max) return false;
      if (tokens.length) {
        const hay = norm(`${p.name} ${p.brand} ${p.series} ${p.model} core${p.cpu} ${p.cpu} gen${p.gen} ${p.screen} ${p.gpu} ${p.category}`);
        if (!tokens.every((t) => hay.includes(t))) return false;
      }
      return true;
    });
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "gen-desc") list.sort((a, b) => b.gen - a.gen);
    return list;
  }, [q, cat, type, cpu, price, sort]);

  const reset = () => {
    setQ("");
    if (!fixedCategory) setCat("all");
    setType("all");
    setCpu("all");
    setPrice("all");
    setSort("default");
  };

  const chip = (active: boolean) =>
    `rounded-full border px-3.5 py-1.5 text-[13px] font-bold transition ${
      active ? "border-[#1d6bff] bg-[#1d6bff] text-white" : "border-slate-200 bg-white text-slate-700 hover:border-[#1d6bff] hover:text-[#1d6bff]"
    }`;

  const typesPresent = (Object.keys(TYPE_LABELS) as ProductType[]).filter((t) => PRODUCTS.some((p) => p.type === t));

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
      <aside className="lg:sticky lg:top-36 lg:self-start">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="ابحث باسم المنتج…"
              aria-label="بحث باسم المنتج"
              className="h-11 w-full rounded-xl border border-slate-200 bg-white pe-3 ps-10 text-sm outline-none focus:border-[#1d6bff] focus:ring-4 focus:ring-blue-100"
            />
            <Search size={18} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-slate-400" />
          </div>
          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white text-slate-700 lg:hidden"
            aria-label="التصفية"
            aria-expanded={showFilters}
          >
            <SlidersHorizontal size={18} />
          </button>
        </div>

        <div className={`${showFilters ? "block" : "hidden"} mt-4 space-y-6 rounded-2xl border border-slate-200 bg-white p-5 lg:block`}>
          {!fixedCategory && (
            <fieldset>
              <legend className="mb-2.5 text-sm font-extrabold text-[#0a1a4d]">التصنيف</legend>
              <div className="flex flex-wrap gap-2">
                <button type="button" className={chip(cat === "all")} onClick={() => setCat("all")}>الكل</button>
                {CATEGORIES.map((c) => (
                  <button key={c.slug} type="button" className={chip(cat === c.slug)} onClick={() => setCat(c.slug)}>
                    {c.nameEn}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          <fieldset>
            <legend className="mb-2.5 text-sm font-extrabold text-[#0a1a4d]">نوع المنتج</legend>
            <div className="flex flex-wrap gap-2">
              <button type="button" className={chip(type === "all")} onClick={() => setType("all")}>الكل</button>
              {typesPresent.map((t) => (
                <button key={t} type="button" className={chip(type === t)} onClick={() => setType(t)}>
                  {TYPE_LABELS[t]}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-2.5 text-sm font-extrabold text-[#0a1a4d]">المعالج</legend>
            <div className="flex flex-wrap gap-2">
              {[["all", "الكل"], ["i5", "Core i5"], ["i7", "Core i7"]].map(([k, l]) => (
                <button key={k} type="button" className={chip(cpu === k)} onClick={() => setCpu(k)}>{l}</button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-2.5 text-sm font-extrabold text-[#0a1a4d]">السعر (د.ع)</legend>
            <div className="grid gap-1.5">
              {PRICE_RANGES.map((r) => (
                <label key={r.key} className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm hover:bg-slate-50">
                  <input type="radio" name="price" checked={price === r.key} onChange={() => setPrice(r.key)} className="h-4 w-4 accent-[#1d6bff]" />
                  {r.label}
                </label>
              ))}
            </div>
          </fieldset>

          <button type="button" onClick={reset} className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-100 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-200">
            <RotateCcw size={15} /> إعادة ضبط التصفية
          </button>
        </div>
      </aside>

      <div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold text-slate-600" aria-live="polite">
            {results.length} منتج{q.trim() ? <> لنتيجة «<b className="text-[#0a1a4d]">{q}</b>»</> : null}
          </p>
          <label className="flex items-center gap-2 text-sm">
            <span className="font-semibold text-slate-600">الترتيب:</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold outline-none focus:border-[#1d6bff]">
              <option value="default">الافتراضي</option>
              <option value="price-asc">السعر: الأقل أولاً</option>
              <option value="price-desc">السعر: الأعلى أولاً</option>
              <option value="gen-desc">الأحدث (جيل المعالج)</option>
            </select>
          </label>
        </div>

        {results.length === 0 ? (
          <div className="grid place-items-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <PackageSearch size={44} className="text-slate-400" />
            <h3 className="mt-3 text-lg font-extrabold text-[#0a1a4d]">لا توجد منتجات مطابقة</h3>
            <p className="mt-1 text-sm text-slate-600">جرّب تغيير كلمات البحث أو إعادة ضبط التصفية.</p>
            <button type="button" onClick={reset} className="mt-5 rounded-xl bg-[#1d6bff] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0f55d6]">
              إعادة ضبط التصفية
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((p, i) => (
              <ProductCard key={p.slug} product={p} priority={i < 3} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
