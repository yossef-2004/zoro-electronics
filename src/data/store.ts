export const STORE = {
  nameAr: "زورو للإلكترونيات",
  nameEn: "Zoro Electronics",
  phoneLocal: "0773 380 7200",
  phoneIntl: "+964 773 380 7200",
  phoneTel: "+9647733807200",
  phone2: "0788 613 7171",
  phone2Tel: "+9647886137171",
  whatsappNumber: "9647733807200",
  email: "nooraldin20002@gmail.com",
  facebook: "https://www.facebook.com/share/1UBWYUXtWx/",
  tiktok: "https://www.tiktok.com/@nooraldin1",
  address: "الكرادة – شارع الصناعة – مجمع المجداف",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export const GOVERNORATES = [
  "بغداد",
  "البصرة",
  "نينوى",
  "أربيل",
  "السليمانية",
  "دهوك",
  "كركوك",
  "الأنبار",
  "بابل",
  "كربلاء",
  "النجف",
  "القادسية (الديوانية)",
  "واسط",
  "ميسان",
  "ذي قار",
  "المثنى",
  "صلاح الدين",
  "ديالى",
] as const;

export function formatIQD(n: number): string {
  return `${new Intl.NumberFormat("en-US").format(n)} د.ع`;
}

export function whatsappLink(text?: string): string {
  const base = `https://wa.me/${STORE.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
