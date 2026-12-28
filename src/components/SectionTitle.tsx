import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  href,
  hrefLabel = "عرض الكل",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  href?: string;
  hrefLabel?: string;
}) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
      <div>
        {eyebrow && <p className="mb-1 text-sm font-bold text-[#1d6bff]">{eyebrow}</p>}
        <h2 className="text-2xl font-extrabold text-[#0a1a4d] sm:text-3xl">{title}</h2>
        {subtitle && <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">{subtitle}</p>}
      </div>
      {href && (
        <Link href={href} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-[#0a1a4d] transition hover:border-[#1d6bff] hover:text-[#1d6bff]">
          {hrefLabel}
          <ArrowLeft size={16} />
        </Link>
      )}
    </div>
  );
}
