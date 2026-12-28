import { IMAGE_MAP } from "@/data/products";
import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, CreditCard, MapPin, Phone, ShieldCheck, Truck, Mail } from "lucide-react";
import { CATEGORIES, PRODUCTS, productsByCategory } from "@/data/products";
import { STORE, formatIQD, whatsappLink } from "@/data/store";
import ProductCard from "@/components/ProductCard";
import CategoryCard from "@/components/CategoryCard";
import SectionTitle from "@/components/SectionTitle";
import { FacebookIcon, TikTokIcon, WhatsAppIcon } from "@/components/icons";

export default function HomePage() {
  const featured = PRODUCTS.filter((p) => p.isFeatured).slice(0, 8);
  const newest = [...PRODUCTS].sort((a, b) => b.gen - a.gen || b.price - a.price).slice(0, 4);
  const budget = PRODUCTS.filter((p) => p.price <= 250000).sort((a, b) => a.price - b.price).slice(0, 4);
  const cheapest = Math.min(...PRODUCTS.map((p) => p.price));

  return (
    <>
      {/* القسم الرئيسي */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#06102e] via-[#0a1a4d] to-[#0d3aa8] text-white">
        <div className="pointer-events-none absolute -start-24 top-10 h-72 w-72 rounded-full bg-[#1d6bff]/30 blur-3xl" />
        <div className="pointer-events-none absolute -end-20 bottom-0 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 lg:grid-cols-2 lg:py-20">
          <div className="fade-up">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-blue-100 ring-1 ring-white/15">
              <BadgeCheck size={16} className="text-amber-300" /> Performance. Reliability. Business Ready.
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.25] sm:text-5xl">
              لابتوبات بمواصفات واضحة
              <br />
              من <span className="text-amber-300">زورو</span> للإلكترونيات
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-blue-100/90">
              Dell Latitude وHP ProBook وLenovo ThinkPad وDell Precision… {PRODUCTS.length} جهازاً بأسعار معلنة بالدينار العراقي تبدأ من{" "}
              <b className="text-white">{formatIQD(cheapest)}</b>. اختر جهازك وأرسل طلبك مباشرة عبر واتساب.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/products" className="rounded-xl bg-amber-400 px-7 py-3.5 text-base font-extrabold text-[#0a1a4d] shadow-lg shadow-amber-500/20 transition hover:bg-amber-300">
                تصفح جميع المنتجات
              </Link>
              <Link href="/categories" className="rounded-xl bg-white/10 px-7 py-3.5 text-base font-bold ring-1 ring-white/25 transition hover:bg-white/20">
                التصنيفات
              </Link>
            </div>
            <dl className="mt-9 grid max-w-md grid-cols-3 gap-4 text-center">
              {[
                [String(PRODUCTS.length), "جهاز معروض"],
                [String(CATEGORIES.length), "تصنيفات"],
                ["72", "صورة حقيقية"],
              ].map(([n, l]) => (
                <div key={l} className="rounded-2xl bg-white/10 px-2 py-3 ring-1 ring-white/10">
                  <dt className="text-2xl font-extrabold text-amber-300">{n}</dt>
                  <dd className="text-xs text-blue-100">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto grid w-full max-w-xl grid-cols-3 items-center gap-3 sm:gap-4">
            {[
              { src: `/products/${IMAGE_MAP["011"]}`, href: "/products/dell-latitude-5410", cls: "translate-y-6 -rotate-3" },
              { src: `/products/${IMAGE_MAP["008"]}`, href: "/products/dell-latitude-5430", cls: "-translate-y-2 scale-110 z-10" },
              { src: `/products/${IMAGE_MAP["013"]}`, href: "/products/lenovo-thinkpad-yoga-x390", cls: "translate-y-6 rotate-3" },
            ].map((h, i) => (
              <Link
                key={h.src}
                href={h.href}
                className={`relative block aspect-[4/5] overflow-hidden rounded-2xl bg-[#071236] shadow-2xl shadow-black/40 ring-1 ring-white/20 transition hover:scale-[1.04] ${h.cls}`}
              >
                <Image src={h.src} alt="إعلان جهاز من متجر زورو للإلكترونيات" fill sizes="(min-width:1024px) 20vw, 30vw" className="object-contain" priority={i === 1} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* شريط المزايا */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-5 md:grid-cols-4">
          {[
            [Truck, "توصيل سريع", "إلى بغداد والمحافظات"],
            [CreditCard, "بيع نقد وقسط", "حسب إعلانات المتجر"],
            [ShieldCheck, "ضمان شهر استبدال", "على أجهزة مختارة"],
            [Phone, STORE.phoneLocal, "اتصال أو واتساب"],
          ].map(([Icon, t, s]) => {
            const I = Icon as typeof Truck;
            return (
              <div key={t as string} className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-[#1d6bff]">
                  <I size={22} />
                </span>
                <div className="leading-tight">
                  <div className="text-sm font-extrabold text-[#0a1a4d]" dir={t === STORE.phoneLocal ? "ltr" : undefined}>{t as string}</div>
                  <div className="text-xs text-slate-500">{s as string}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* التصنيفات */}
      <section className="mx-auto max-w-7xl px-4 pt-16">
        <SectionTitle eyebrow="تسوّق حسب التصنيف" title="التصنيفات الرئيسية" subtitle="كل تصنيف يضم أجهزته الفعلية بصورها ومواصفاتها وأسعارها." href="/categories" hrefLabel="كل التصنيفات" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <CategoryCard key={c.slug} category={c} />
          ))}
        </div>
      </section>

      {/* المنتجات المميزة */}
      <section className="mx-auto max-w-7xl px-4 pt-16">
        <SectionTitle eyebrow="اختيارات زورو" title="المنتجات المميزة" subtitle="مجموعة من أقوى الأجهزة المعروضة من حيث المعالج والمواصفات." href="/products" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p, i) => (
            <ProductCard key={p.slug} product={p} priority={i < 4} />
          ))}
        </div>
      </section>

      {/* عرض الدفع */}
      <section className="mx-auto mt-16 max-w-7xl px-4">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-l from-amber-400 to-amber-300 p-8 sm:p-10">
          <div className="relative z-10 grid items-center gap-6 md:grid-cols-[1fr_auto]">
            <div>
              <p className="text-sm font-extrabold text-[#0a1a4d]/70">تسهيلات الشراء</p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#0a1a4d] sm:text-3xl">بيع نقد وقسط • أسعار منافسة • توصيل سريع</h2>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-[#0a1a4d]/80">
                نعرض في المتجر الأسعار المعلنة فقط دون خصومات وهمية. للاستفسار عن شروط القسط أو التوصيل تواصل معنا مباشرة.
              </p>
            </div>
            <a
              href={whatsappLink("مرحباً زورو للإلكترونيات، أريد الاستفسار عن البيع بالقسط.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0a1a4d] px-6 py-3.5 font-bold text-white transition hover:bg-[#13286e]"
            >
              <WhatsAppIcon className="h-5 w-5" /> اسأل عن التقسيط
            </a>
          </div>
        </div>
      </section>

      {/* أحدث المنتجات */}
      <section className="mx-auto max-w-7xl px-4 pt-16">
        <SectionTitle eyebrow="أحدث الأجيال" title="أحدث المنتجات" subtitle="الأجهزة ذات المعالجات الأحدث (الجيل العاشر فما فوق)." href="/products" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {newest.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* اقتصادية */}
      <section className="mx-auto max-w-7xl px-4 pt-16">
        <SectionTitle eyebrow="للميزانيات الاقتصادية" title="أجهزة بأسعار مناسبة" subtitle={`أجهزة تبدأ من ${formatIQD(cheapest)} وحتى 250,000 د.ع.`} href="/products?sort=price-asc" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {budget.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* أقسام مصغّرة لكل تصنيف */}
      {CATEGORIES.map((c) => {
        const list = productsByCategory(c.slug).slice(0, 4);
        return (
          <section key={c.slug} className="mx-auto max-w-7xl px-4 pt-16">
            <SectionTitle title={c.name} subtitle={c.description} href={`/categories/${c.slug}`} hrefLabel={`كل ${c.nameEn}`} />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {list.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </section>
        );
      })}

      {/* مميزات المتجر */}
      <section className="mx-auto max-w-7xl px-4 pt-20">
        <SectionTitle eyebrow="لماذا زورو؟" title="مميزات المتجر" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            ["مواصفات واضحة", "المعالج والشاشة والذاكرة والتخزين وكرت الشاشة معروضة لكل جهاز كما في إعلانه."],
            ["أسعار بالدينار العراقي", "السعر ظاهر على كل منتج ويُحسب مجموع السلة تلقائياً."],
            ["طلب سهل عبر واتساب", "رسالة جاهزة تتضمن منتجاتك وعنوانك، وتراجعها قبل الإرسال."],
            ["مكان معروف في بغداد", STORE.address],
          ].map(([t, d], i) => (
            <div key={t} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
              <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-[#0a1a4d] text-lg font-extrabold text-amber-300">{i + 1}</span>
              <h3 className="text-lg font-extrabold text-[#0a1a4d]">{t}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* التواصل */}
      <section className="mx-auto max-w-7xl px-4 pt-20">
        <div className="grid overflow-hidden rounded-3xl bg-[#0a1a4d] text-white lg:grid-cols-2">
          <div className="p-8 sm:p-10">
            <p className="text-sm font-bold text-amber-300">تواصل معنا</p>
            <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">نسعد بخدمتك والإجابة عن استفساراتك</h2>
            <ul className="mt-6 grid gap-3.5 text-sm">
              <li className="flex items-center gap-3"><Phone size={18} className="text-amber-300" /><a href={`tel:${STORE.phoneTel}`} dir="ltr" className="hover:underline">{STORE.phoneLocal}</a></li>
              <li className="flex items-center gap-3"><Mail size={18} className="text-amber-300" /><a href={`mailto:${STORE.email}`} dir="ltr" className="hover:underline">{STORE.email}</a></li>
              <li className="flex items-center gap-3"><MapPin size={18} className="text-amber-300" />{STORE.address}</li>
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={whatsappLink("مرحباً زورو للإلكترونيات")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#25d366] px-5 py-3 font-bold text-white hover:bg-[#1db955]"><WhatsAppIcon className="h-5 w-5" /> واتساب</a>
              <a href={`tel:${STORE.phoneTel}`} className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-3 font-bold ring-1 ring-white/20 hover:bg-white/20"><Phone size={18} /> اتصال مباشر</a>
              <a href={STORE.facebook} target="_blank" rel="noopener noreferrer" aria-label="فيسبوك" className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 ring-1 ring-white/20 hover:bg-[#1877f2]"><FacebookIcon className="h-5 w-5" /></a>
              <a href={STORE.tiktok} target="_blank" rel="noopener noreferrer" aria-label="تيك توك" className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 ring-1 ring-white/20 hover:bg-black"><TikTokIcon className="h-5 w-5" /></a>
            </div>
          </div>
          <div className="relative hidden min-h-64 lg:block">
            <Image src="/products/043.jpg" alt="Dell Latitude 5530" fill sizes="40vw" className="object-cover object-top opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a1a4d] via-[#0a1a4d]/30 to-transparent" />
          </div>
        </div>
      </section>
    </>
  );
}
