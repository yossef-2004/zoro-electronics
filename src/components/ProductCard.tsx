import Image from "next/image";
import Link from "next/link";
import { Eye } from "lucide-react";
import type { Product } from "@/data/products";
import { TYPE_LABELS } from "@/data/products";
import { formatIQD } from "@/data/store";
import AddToCartButton from "./AddToCartButton";

export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const href = `/products/${product.slug}`;
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/10">
      <Link href={href} className="relative block aspect-[4/5] overflow-hidden bg-[#071236]" aria-label={`عرض تفاصيل ${product.name}`}>
        <Image
          src={product.images[0]}
          alt={`${product.name} – ${product.specSummary}`}
          fill
          sizes="(min-width:1280px) 22vw, (min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw"
          className="object-contain transition duration-500 group-hover:scale-[1.03]"
          priority={priority}
        />
        <div className="absolute start-3 top-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-extrabold text-[#0a1a4d]">جيل حديث</span>
          )}
          {product.type !== "business" && (
            <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-[#0a1a4d]">{TYPE_LABELS[product.type]}</span>
          )}
        </div>
        {product.images.length > 1 && (
          <span className="absolute bottom-3 end-3 rounded-full bg-black/60 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur">
            {product.images.length} صور
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-semibold text-[#1d6bff]">{product.brand} {product.series}</p>
        <h3 className="mt-1 text-[17px] font-extrabold leading-snug text-[#0a1a4d]" dir="ltr" style={{ textAlign: "start" }}>
          <Link href={href} className="hover:text-[#1d6bff]">{product.name}</Link>
        </h3>
        <p className="mt-2 text-[13px] leading-6 text-slate-600">{product.shortDescription}</p>

        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="text-xl font-extrabold text-[#0a1a4d]">{formatIQD(product.price)}</span>
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">اسأل عن التوفر</span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link
            href={href}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-[13px] font-bold text-slate-700 transition hover:border-[#1d6bff] hover:text-[#1d6bff]"
          >
            <Eye size={15} />
            التفاصيل
          </Link>
          <AddToCartButton slug={product.slug} size="sm" label="أضف للسلة" />
        </div>
      </div>
    </article>
  );
}
