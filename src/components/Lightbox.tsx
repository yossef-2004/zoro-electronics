"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxItem {
  src: string;
  alt: string;
  caption?: string;
  href?: string;
}

export default function Lightbox({
  items,
  index,
  onClose,
  onChange,
}: {
  items: LightboxItem[];
  index: number;
  onClose: () => void;
  onChange: (i: number) => void;
}) {
  const n = items.length;
  const item = items[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      // في الواجهة العربية: السهم الأيمن = السابق، الأيسر = التالي
      if (e.key === "ArrowLeft") onChange((index + 1) % n);
      if (e.key === "ArrowRight") onChange((index - 1 + n) % n);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [index, n, onClose, onChange]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-black/90 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="عرض الصورة مكبّرة">
      <div className="flex items-center justify-between p-3 text-white">
        <span className="text-sm text-white/80">{index + 1} / {n}</span>
        <button type="button" onClick={onClose} aria-label="إغلاق" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20">
          <X size={22} />
        </button>
      </div>

      <div className="relative min-h-0 flex-1" onClick={onClose}>
        <Image src={item.src} alt={item.alt} fill sizes="100vw" className="object-contain p-2" priority />
      </div>

      {n > 1 && (
        <>
          <button type="button" aria-label="السابق" onClick={() => onChange((index - 1 + n) % n)} className="absolute end-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white hover:bg-white/30">
            <ChevronRight size={26} />
          </button>
          <button type="button" aria-label="التالي" onClick={() => onChange((index + 1) % n)} className="absolute start-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white hover:bg-white/30">
            <ChevronLeft size={26} />
          </button>
        </>
      )}

      {(item.caption || item.href) && (
        <div className="flex items-center justify-center gap-4 p-3 text-sm text-white">
          {item.caption && <span dir="ltr" className="font-bold">{item.caption}</span>}
          {item.href && (
            <Link href={item.href} className="rounded-lg bg-[#1d6bff] px-4 py-1.5 font-bold hover:bg-[#0f55d6]">
              عرض المنتج
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
