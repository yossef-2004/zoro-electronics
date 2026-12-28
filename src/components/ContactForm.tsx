"use client";

import { useState } from "react";
import { STORE, whatsappLink } from "@/data/store";
import { WhatsAppIcon } from "./icons";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [url, setUrl] = useState<string | null>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2 || message.trim().length < 5) {
      setError("يرجى كتابة اسمك ورسالتك.");
      return;
    }
    setError("");
    const link = whatsappLink(`مرحباً ${STORE.nameAr}،\nالاسم: ${name.trim()}\n${message.trim()}`);
    setUrl(link);
    window.open(link, "_blank", "noopener,noreferrer");
  }

  const input = "w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-[#1d6bff] focus:ring-4 focus:ring-blue-100";

  return (
    <form onSubmit={submit} noValidate className="mt-5 grid gap-4">
      <div>
        <label htmlFor="c-name" className="mb-1.5 block text-sm font-bold">الاسم</label>
        <input id="c-name" value={name} onChange={(e) => setName(e.target.value)} className={`${input} h-12`} autoComplete="name" />
      </div>
      <div>
        <label htmlFor="c-msg" className="mb-1.5 block text-sm font-bold">رسالتك</label>
        <textarea id="c-msg" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className={`${input} py-3`} />
      </div>
      {error && <p className="text-sm font-semibold text-red-600" role="alert">{error}</p>}
      <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25d366] py-3.5 font-extrabold text-white hover:bg-[#1db955]">
        <WhatsAppIcon className="h-5 w-5" /> فتح واتساب بالرسالة
      </button>
      {url && (
        <p className="rounded-xl bg-amber-50 p-3 text-sm leading-7 text-amber-900" role="status">
          فُتح واتساب بالرسالة الجاهزة — <b>لم تُرسل بعد</b>، اضغط إرسال داخل واتساب. إن لم يفتح{" "}
          <a href={url} target="_blank" rel="noopener noreferrer" className="font-extrabold underline">اضغط هنا</a>.
        </p>
      )}
    </form>
  );
}
