"use client";

import { useState } from "react";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import Lightbox from "./Lightbox";

export default function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl border border-slate-200 bg-[#071236] shadow-sm"
        aria-label="تكبير الصورة"
      >
        <Image src={images[active]} alt={`${name} – صورة ${active + 1}`} fill sizes="(min-width:1024px) 45vw, 95vw" className="object-contain" priority />
        <span className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-bold text-white backdrop-blur transition group-hover:bg-[#1d6bff]">
          <ZoomIn size={15} /> تكبير
        </span>
      </button>

      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-2.5 sm:grid-cols-6">
          {images.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`عرض الصورة ${i + 1}`}
                aria-current={i === active}
                className={`relative block aspect-square w-full overflow-hidden rounded-xl border-2 bg-[#071236] transition ${
                  i === active ? "border-[#1d6bff]" : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <Image src={src} alt="" fill sizes="120px" className="object-cover object-top" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {open && (
        <Lightbox
          items={images.map((src, i) => ({ src, alt: `${name} – صورة ${i + 1}` }))}
          index={active}
          onChange={setActive}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
}
