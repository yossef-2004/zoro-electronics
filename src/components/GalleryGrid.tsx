"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { CATEGORIES, ALL_IMAGES } from "@/data/products";
import Lightbox from "./Lightbox";

export default function GalleryGrid() {
  const [cat, setCat] = useState("all");
  const [open, setOpen] = useState<number | null>(null);

  const list = useMemo(() => ALL_IMAGES.filter((i) => cat === "all" || i.product.category === cat), [cat]);

  const chip = (a: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-bold transition ${a ? "border-[#1d6bff] bg-[#1d6bff] text-white" : "border-slate-200 bg-white text-slate-700 hover:border-[#1d6bff] hover:text-[#1d6bff]"}`;

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="تصنيف الصور">
        <button type="button" className={chip(cat === "all")} onClick={() => setCat("all")}>الكل ({ALL_IMAGES.length})</button>
        {CATEGORIES.map((c) => (
          <button key={c.slug} type="button" className={chip(cat === c.slug)} onClick={() => setCat(c.slug)}>
            {c.nameEn} ({ALL_IMAGES.filter((i) => i.product.category === c.slug).length})
          </button>
        ))}
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {list.map((img, i) => (
          <li key={img.src}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#071236] ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-lg"
              aria-label={`تكبير صورة ${img.product.name}`}
            >
              <Image src={img.src} alt={`${img.product.name} – ${img.product.specSummary}`} fill sizes="(min-width:1280px) 20vw, (min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw" className="object-contain transition duration-300 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-2 pt-6 text-start text-[11px] font-bold text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100" dir="ltr">
                {img.product.name}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {open !== null && (
        <Lightbox
          items={list.map((i) => ({ src: i.src, alt: `${i.product.name} – ${i.product.specSummary}`, caption: i.product.name, href: `/products/${i.product.slug}` }))}
          index={open}
          onChange={setOpen}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  );
}
