"use client";

import { useState } from "react";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { MAX_QTY } from "@/lib/cart";
import AddToCartButton from "./AddToCartButton";
import { WhatsAppIcon } from "./icons";

export default function ProductBuyBox({ slug, waLink }: { slug: string; waLink: string }) {
  const [qty, setQty] = useState(1);
  return (
    <div className="mt-6 space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex items-center rounded-xl border border-slate-200 bg-white" role="group" aria-label="الكمية">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="تقليل الكمية" className="grid h-12 w-12 place-items-center text-slate-700 hover:text-[#1d6bff] disabled:opacity-40">
            <Minus size={18} />
          </button>
          <span className="w-10 text-center text-base font-extrabold" aria-live="polite">{qty}</span>
          <button type="button" onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))} disabled={qty >= MAX_QTY} aria-label="زيادة الكمية" className="grid h-12 w-12 place-items-center text-slate-700 hover:text-[#1d6bff] disabled:opacity-40">
            <Plus size={18} />
          </button>
        </div>
        <AddToCartButton slug={slug} qty={qty} size="lg" className="flex-1" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Link href="/cart" className="rounded-xl border border-slate-200 bg-white py-3 text-center text-sm font-bold text-[#0a1a4d] hover:border-[#1d6bff] hover:text-[#1d6bff]">
          الانتقال إلى السلة
        </Link>
        <a href={waLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25d366] py-3 text-sm font-bold text-white hover:bg-[#1db955]">
          <WhatsAppIcon className="h-5 w-5" /> استفسار عبر واتساب
        </a>
      </div>
      <p className="text-xs text-slate-500">الحد الأقصى {MAX_QTY} قطع للطلب الواحد. لا تتوفر بيانات مخزون دقيقة، لذا يؤكد المتجر التوفر عند استلام طلبك.</p>
    </div>
  );
}
