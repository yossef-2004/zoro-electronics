"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto grid max-w-xl place-items-center px-4 py-24 text-center">
      <h1 className="text-2xl font-extrabold text-[#0a1a4d]">حدث خطأ غير متوقع</h1>
      <p className="mt-2 text-sm text-slate-600">نعتذر عن ذلك. حاول مرة أخرى، وإن استمرت المشكلة تواصل معنا.</p>
      <button type="button" onClick={reset} className="mt-6 rounded-xl bg-[#1d6bff] px-6 py-3 font-bold text-white hover:bg-[#0f55d6]">
        إعادة المحاولة
      </button>
    </div>
  );
}
