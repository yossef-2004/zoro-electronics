import type { Metadata } from "next";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "معرض الصور",
  description: "معرض صور أجهزة زورو للإلكترونيات: Dell Latitude وHP ProBook وLenovo ThinkPad وDell Precision.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold text-[#0a1a4d]">معرض الصور</h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">
          جميع صور المتجر مصنّفة حسب نوع الجهاز. اضغط على أي صورة لتكبيرها والتنقل بين الصور بالأسهم أو السحب، ومنها يمكنك الانتقال إلى صفحة المنتج.
        </p>
      </header>
      <GalleryGrid />
    </div>
  );
}
