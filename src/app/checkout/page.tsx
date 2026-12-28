"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, Info, ShieldCheck } from "lucide-react";
import { useCart } from "@/lib/cart";
import { GOVERNORATES, STORE, formatIQD, whatsappLink } from "@/data/store";
import { WhatsAppIcon } from "@/components/icons";

interface Form {
  name: string;
  phone: string;
  governorate: string;
  area: string;
  address: string;
  notes: string;
}

const EMPTY: Form = { name: "", phone: "", governorate: "", area: "", address: "", notes: "" };

function validate(f: Form): Partial<Record<keyof Form, string>> {
  const e: Partial<Record<keyof Form, string>> = {};
  if (f.name.trim().length < 3) e.name = "يرجى كتابة الاسم الكامل";
  const digits = f.phone.replace(/[\s\-+()]/g, "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
  if (!/^(964|0)?7\d{9}$/.test(digits)) e.phone = "أدخل رقم هاتف عراقي صحيحاً مثل 07701234567";
  if (!f.governorate) e.governorate = "اختر المحافظة";
  if (f.area.trim().length < 2) e.area = "اكتب المنطقة";
  if (f.address.trim().length < 5) e.address = "اكتب عنوان التوصيل بالتفصيل";
  return e;
}

export default function CheckoutPage() {
  const { ready, lines, total, count } = useCart();
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [waUrl, setWaUrl] = useState<string | null>(null);

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
    setWaUrl(null);
  };

  function buildMessage(): string {
    const items = lines
      .map((l, i) => `${i + 1}) ${l.product.name}\n   الكمية: ${l.qty} × ${formatIQD(l.product.price)} = ${formatIQD(l.lineTotal)}`)
      .join("\n");
    return [
      `🛒 طلب جديد من ${STORE.nameAr} – ${STORE.nameEn}`,
      "",
      `👤 الاسم: ${form.name.trim()}`,
      `📞 الهاتف: ${form.phone.trim()}`,
      "",
      "📦 المنتجات المطلوبة:",
      items,
      "",
      `💰 المجموع النهائي: ${formatIQD(total)}`,
      "",
      "📍 عنوان التوصيل:",
      `${form.governorate} – ${form.area.trim()}`,
      form.address.trim(),
      form.notes.trim() ? `\n📝 ملاحظات: ${form.notes.trim()}` : "",
    ]
      .filter((x, i, arr) => !(x === "" && arr[i - 1] === ""))
      .join("\n");
  }

  function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0 || lines.length === 0) {
      document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }
    const url = whatsappLink(buildMessage());
    setWaUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  if (!ready) return <div className="mx-auto max-w-7xl px-4 py-20 text-center text-slate-500">جارٍ التحميل…</div>;

  if (lines.length === 0) {
    return (
      <div className="mx-auto grid max-w-xl place-items-center px-4 py-20 text-center">
        <h1 className="text-2xl font-extrabold text-[#0a1a4d]">لا توجد منتجات في السلة</h1>
        <p className="mt-2 text-sm text-slate-600">أضف منتجاً واحداً على الأقل لإتمام الطلب.</p>
        <Link href="/products" className="mt-6 rounded-xl bg-[#1d6bff] px-7 py-3 font-bold text-white hover:bg-[#0f55d6]">تصفح المنتجات</Link>
      </div>
    );
  }

  const field = (k: keyof Form) =>
    `h-12 w-full rounded-xl border bg-white px-4 text-sm outline-none transition focus:ring-4 ${
      errors[k] ? "border-red-400 focus:ring-red-100" : "border-slate-200 focus:border-[#1d6bff] focus:ring-blue-100"
    }`;

  const err = (k: keyof Form) =>
    errors[k] ? (
      <p id={`${k}-err`} className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-red-600">
        <AlertCircle size={13} /> {errors[k]}
      </p>
    ) : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-[#0a1a4d]">إتمام الطلب</h1>
      <p className="mt-2 text-sm text-slate-600">املأ بيانات التوصيل ثم أرسل الطلب عبر واتساب. يمكنك مراجعة الرسالة قبل إرسالها.</p>

      <form onSubmit={submit} noValidate className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_400px]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-extrabold text-[#0a1a4d]">بيانات العميل والتوصيل</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-bold">الاسم الكامل *</label>
              <input id="name" autoComplete="name" value={form.name} onChange={set("name")} aria-invalid={!!errors.name} aria-describedby="name-err" className={field("name")} />
              {err("name")}
            </div>
            <div>
              <label htmlFor="phone" className="mb-1.5 block text-sm font-bold">رقم الهاتف *</label>
              <input id="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" placeholder="07XX XXX XXXX" value={form.phone} onChange={set("phone")} aria-invalid={!!errors.phone} aria-describedby="phone-err" className={`${field("phone")} text-start`} />
              {err("phone")}
            </div>
            <div>
              <label htmlFor="governorate" className="mb-1.5 block text-sm font-bold">المحافظة *</label>
              <select id="governorate" value={form.governorate} onChange={set("governorate")} aria-invalid={!!errors.governorate} aria-describedby="governorate-err" className={field("governorate")}>
                <option value="">اختر المحافظة</option>
                {GOVERNORATES.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
              {err("governorate")}
            </div>
            <div>
              <label htmlFor="area" className="mb-1.5 block text-sm font-bold">المنطقة *</label>
              <input id="area" autoComplete="address-level2" value={form.area} onChange={set("area")} aria-invalid={!!errors.area} aria-describedby="area-err" className={field("area")} />
              {err("area")}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="address" className="mb-1.5 block text-sm font-bold">العنوان بالتفصيل *</label>
              <textarea id="address" rows={3} placeholder="الحي، الشارع، أقرب نقطة دالة…" value={form.address} onChange={set("address")} aria-invalid={!!errors.address} aria-describedby="address-err" className={`${field("address")} h-auto py-3`} />
              {err("address")}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="notes" className="mb-1.5 block text-sm font-bold">ملاحظات إضافية (اختياري)</label>
              <textarea id="notes" rows={2} value={form.notes} onChange={set("notes")} className={`${field("notes")} h-auto py-3`} />
            </div>
          </div>
          <p className="mt-5 flex items-start gap-2 text-xs leading-6 text-slate-500">
            <ShieldCheck size={16} className="mt-0.5 shrink-0 text-emerald-600" />
            بياناتك لا تُحفظ في أي قاعدة بيانات ولا تُرسل لأي جهة؛ تُستخدم فقط لتجهيز رسالة واتساب التي ترسلها بنفسك إلى المتجر.
          </p>
        </div>

        <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-36">
          <h2 className="text-lg font-extrabold text-[#0a1a4d]">المنتجات المطلوبة ({count})</h2>
          <ul className="mt-4 divide-y divide-slate-100">
            {lines.map((l) => (
              <li key={l.product.slug} className="flex gap-3 py-3">
                <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-[#071236]">
                  <Image src={l.product.images[0]} alt={l.product.name} fill sizes="56px" className="object-contain" />
                </div>
                <div className="min-w-0 flex-1 text-sm">
                  <p className="font-bold leading-snug text-[#0a1a4d]" dir="ltr" style={{ textAlign: "start" }}>{l.product.name}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{l.qty} × {formatIQD(l.product.price)}</p>
                </div>
                <span className="text-sm font-extrabold">{formatIQD(l.lineTotal)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-4">
            <span className="font-extrabold text-[#0a1a4d]">المجموع النهائي</span>
            <span className="text-xl font-extrabold text-[#1d6bff]">{formatIQD(total)}</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">أجور التوصيل (إن وجدت) تُحدَّد مع المتجر عند تأكيد الطلب.</p>

          <button type="submit" className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25d366] py-4 text-base font-extrabold text-white transition hover:bg-[#1db955] active:scale-[0.98]">
            <WhatsAppIcon className="h-6 w-6" /> إرسال الطلب عبر واتساب
          </button>
          <Link href="/cart" className="mt-3 block text-center text-sm font-bold text-slate-600 hover:text-[#1d6bff]">تعديل السلة</Link>

          {waUrl && (
            <div role="status" className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-7 text-amber-900">
              <p className="flex items-start gap-2 font-bold"><Info size={18} className="mt-1 shrink-0" /> تم فتح واتساب بالرسالة الجاهزة.</p>
              <p className="mt-1">
                <b>طلبك لم يُرسل بعد</b> — اضغط زر الإرسال داخل واتساب لإتمامه. إن لم يُفتح التطبيق{" "}
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="font-extrabold underline">اضغط هنا</a>.
              </p>
            </div>
          )}
        </aside>
      </form>
    </div>
  );
}
