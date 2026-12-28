import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto grid max-w-xl place-items-center px-4 py-24 text-center">
      <p className="text-7xl font-extrabold text-[#1d6bff]">404</p>
      <h1 className="mt-3 text-2xl font-extrabold text-[#0a1a4d]">الصفحة غير موجودة</h1>
      <p className="mt-2 text-sm text-slate-600">ربما تغيّر الرابط أو لم يعد المنتج متاحاً في الكتالوج.</p>
      <div className="mt-6 flex gap-3">
        <Link href="/" className="rounded-xl bg-[#1d6bff] px-6 py-3 font-bold text-white hover:bg-[#0f55d6]">الرئيسية</Link>
        <Link href="/products" className="rounded-xl border border-slate-200 bg-white px-6 py-3 font-bold text-[#0a1a4d]">المنتجات</Link>
      </div>
    </div>
  );
}
