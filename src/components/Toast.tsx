"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useCart } from "@/lib/cart";

export default function Toast() {
  const { toast } = useCart();
  if (!toast) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-x-4 bottom-5 z-50 mx-auto flex max-w-md items-center gap-3 rounded-2xl bg-[#0a1a4d] px-4 py-3 text-sm text-white shadow-2xl animate-[toast-in_.25s_ease-out]"
    >
      <CheckCircle2 className="shrink-0 text-emerald-400" size={20} />
      <span className="flex-1">{toast}</span>
      <Link href="/cart" className="shrink-0 rounded-lg bg-white/15 px-3 py-1.5 font-bold hover:bg-white/25">
        عرض السلة
      </Link>
    </div>
  );
}
