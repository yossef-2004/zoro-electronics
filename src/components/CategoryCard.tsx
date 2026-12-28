import { IMAGE_MAP } from "@/data/products";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Category } from "@/data/products";
import { productsByCategory } from "@/data/products";

export default function CategoryCard({ category }: { category: Category }) {
  const list = productsByCategory(category.slug);
  const min = Math.min(...list.map((p) => p.price));
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/10"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#071236]">
        <Image
          src={`/products/${IMAGE_MAP[String(category.cover).padStart(3, "0")]}`}
          alt={category.name}
          fill
          sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 92vw"
          className="object-cover object-top transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06102e]/90 via-transparent to-transparent" />
        <span className="absolute bottom-3 start-3 rounded-full bg-amber-400 px-3 py-1 text-xs font-extrabold text-[#0a1a4d]">
          {list.length} منتج
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-lg font-extrabold text-[#0a1a4d]">{category.name}</h3>
        <p className="mt-1.5 line-clamp-2 text-[13px] leading-6 text-slate-600">{category.description}</p>
        <div className="mt-3 flex items-center justify-between text-sm">
          <span className="font-semibold text-slate-500">
            تبدأ من <b className="text-[#0a1a4d]">{new Intl.NumberFormat("en-US").format(min)}</b> د.ع
          </span>
          <span className="inline-flex items-center gap-1 font-bold text-[#1d6bff] transition group-hover:gap-2">
            تصفح <ArrowLeft size={15} />
          </span>
        </div>
      </div>
    </Link>
  );
}
