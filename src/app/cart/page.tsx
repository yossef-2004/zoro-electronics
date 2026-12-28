"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { MAX_QTY, useCart } from "@/lib/cart";
import { formatIQD } from "@/data/store";

export default function CartPage() {
  const { ready, lines, total, count, setQty, remove, clear } = useCart();

  if (!ready) {
    return <div className="mx-auto max-w-7xl px-4 py-20 text-center text-slate-500">جارٍ تحميل السلة…</div>;
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto grid max-w-xl place-items-center px-4 py-20 text-center">
        <span className="grid h-20 w-20 place-items-center rounded-full bg-blue-50 text-[#1d6bff]">
          <ShoppingBag size={36} />
        </span>
        <h1 className="mt-5 text-2xl font-extrabold text-[#0a1a4d]">سلة المشتريات فارغة</h1>
        <p className="mt-2 text-sm text-slate-600">لم تضف أي منتج بعد. تصفح الأجهزة وأضف ما يناسبك.</p>
        <Link href="/products" className="mt-6 rounded-xl bg-[#1d6bff] px-7 py-3 font-bold text-white hover:bg-[#0f55d6]">تصفح المنتجات</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-extrabold text-[#0a1a4d]">سلة المشتريات <span className="text-lg font-bold text-slate-500">({count})</span></h1>
        <button type="button" onClick={() => { if (window.confirm("هل تريد إفراغ السلة بالكامل؟")) clear(); }} className="text-sm font-bold text-red-600 hover:underline">
          إفراغ السلة
        </button>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[1fr_360px]">
        <ul className="grid gap-4">
          {lines.map(({ product: p, qty, lineTotal }) => (
            <li key={p.slug} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
              <Link href={`/products/${p.slug}`} className="relative block h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-[#071236] sm:h-32 sm:w-28">
                <Image src={p.images[0]} alt={p.name} fill sizes="112px" className="object-contain" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <Link href={`/products/${p.slug}`} className="font-extrabold leading-snug text-[#0a1a4d] hover:text-[#1d6bff]" dir="ltr" style={{ textAlign: "start" }}>
                  {p.name}
                </Link>
                <p className="mt-1 text-xs text-slate-500" dir="ltr" style={{ textAlign: "start" }}>{p.specSummary}</p>
                <p className="mt-1 text-sm font-semibold text-slate-700">سعر القطعة: {formatIQD(p.price)}</p>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                  <div className="inline-flex items-center rounded-xl border border-slate-200" role="group" aria-label={`كمية ${p.name}`}>
                    <button type="button" aria-label="تقليل الكمية" onClick={() => setQty(p.slug, qty - 1)} className="grid h-10 w-10 place-items-center hover:text-[#1d6bff]">
                      <Minus size={16} />
                    </button>
                    <span className="w-9 text-center font-extrabold">{qty}</span>
                    <button type="button" aria-label="زيادة الكمية" disabled={qty >= MAX_QTY} onClick={() => setQty(p.slug, qty + 1)} className="grid h-10 w-10 place-items-center hover:text-[#1d6bff] disabled:opacity-40">
                      <Plus size={16} />
                    </button>
                  </div>
                  <span className="text-lg font-extrabold text-[#0a1a4d]">{formatIQD(lineTotal)}</span>
                  <button type="button" onClick={() => remove(p.slug)} aria-label={`حذف ${p.name} من السلة`} className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-bold text-red-600 hover:bg-red-50">
                    <Trash2 size={16} /> حذف
                  </button>
                </div>
                {qty >= MAX_QTY && <p className="mt-2 text-xs text-amber-700">وصلت إلى الحد الأقصى ({MAX_QTY}) للطلب الواحد.</p>}
              </div>
            </li>
          ))}
        </ul>

        <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-36">
          <h2 className="text-lg font-extrabold text-[#0a1a4d]">ملخص الطلب</h2>
          <dl className="mt-4 grid gap-3 text-sm">
            <div className="flex justify-between"><dt className="text-slate-600">عدد القطع</dt><dd className="font-bold">{count}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-600">المجموع الفرعي</dt><dd className="font-bold">{formatIQD(total)}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-600">التوصيل</dt><dd className="font-bold text-slate-500">يُحدَّد عند التأكيد</dd></div>
            <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-base">
              <dt className="font-extrabold text-[#0a1a4d]">المجموع</dt>
              <dd className="text-xl font-extrabold text-[#1d6bff]">{formatIQD(total)}</dd>
            </div>
          </dl>
          <Link href="/checkout" className="mt-5 block rounded-xl bg-[#1d6bff] py-3.5 text-center text-base font-extrabold text-white transition hover:bg-[#0f55d6]">
            إتمام الطلب
          </Link>
          <Link href="/products" className="mt-3 block text-center text-sm font-bold text-slate-600 hover:text-[#1d6bff]">
            متابعة التسوق
          </Link>
        </aside>
      </div>
    </div>
  );
}
