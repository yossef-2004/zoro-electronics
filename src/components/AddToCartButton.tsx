"use client";

import { useState } from "react";
import { Check, ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/cart";

export default function AddToCartButton({
  slug,
  qty = 1,
  className = "",
  size = "md",
  label = "إضافة إلى السلة",
}: {
  slug: string;
  qty?: number;
  className?: string;
  size?: "sm" | "md" | "lg";
  label?: string;
}) {
  const { add } = useCart();
  const [done, setDone] = useState(false);

  const pad = size === "lg" ? "px-6 py-3.5 text-base" : size === "sm" ? "px-3 py-2 text-[13px]" : "px-4 py-2.5 text-sm";

  return (
    <button
      type="button"
      onClick={() => {
        add(slug, qty);
        setDone(true);
        setTimeout(() => setDone(false), 1400);
      }}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-bold transition active:scale-[0.97] ${
        done ? "bg-emerald-500 text-white" : "bg-[#1d6bff] text-white hover:bg-[#0f55d6]"
      } ${pad} ${className}`}
    >
      {done ? <Check size={size === "sm" ? 15 : 18} /> : <ShoppingCart size={size === "sm" ? 15 : 18} />}
      {done ? "تمت الإضافة" : label}
    </button>
  );
}
