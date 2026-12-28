export const IMAGE_MAP: Record<string, string> = {
  "002": "002-1881660553968876.jpg",
  "003": "003-1881660550635543.jpg",
  "004": "004-1881660547302210.jpg",
  "005": "005-1881660543968877.jpg",
  "006": "006-1881660540635544.jpg",
  "007": "007-1881660537302211.jpg",
  "008": "008-1881660533968878.jpg",
  "009": "009-1881660530635545.jpg",
  "010": "010-1881660527302212.jpg",
  "011": "011-1881660523968879.jpg",
  "012": "012-1881660520635546.jpg",
  "013": "013-1881660517302213.jpg",
  "014": "014-1878734337594831.jpg",
  "015": "015-1878734334261498.jpg",
  "016": "016-1878734330928165.jpg",
  "017": "017-1878734327594832.jpg",
  "018": "018-1878734324261499.jpg",
  "019": "019-1878734320928166.jpg",
  "020": "020-1878734317594833.jpg",
  "021": "021-1878734314261500.jpg",
  "022": "022-1878734310928167.jpg",
  "023": "023-1878734307594834.jpg",
  "024": "024-1878734304261501.jpg",
  "025": "025-1878734300928168.jpg",
  "026": "026-1878734297594835.jpg",
  "027": "027-1875387277929537.jpg",
  "028": "028-1875387274596204.jpg",
  "029": "029-1875387271262871.jpg",
  "030": "030-1875387267929538.jpg",
  "031": "031-1875387264596205.jpg",
  "032": "032-1875387261262872.jpg",
  "033": "033-1875387257929539.jpg",
  "034": "034-1875387254596206.jpg",
  "035": "035-1875387251262873.jpg",
  "036": "036-1875387247929540.jpg",
  "037": "037-1875387244596207.jpg",
  "038": "038-1875387241262874.jpg",
  "039": "039-1869709828497282.jpg",
  "040": "040-1864223022379296.jpg",
  "041": "041-1864223019045963.jpg",
  "042": "042-1864223015712630.jpg",
  "043": "043-1864223012379297.jpg",
  "044": "044-1864223009045964.jpg",
  "045": "045-1864223005712631.jpg",
  "046": "046-1864223002379298.jpg",
  "047": "047-1864222999045965.jpg",
  "048": "048-1864222995712632.jpg",
  "049": "049-1864222992379299.jpg",
  "050": "050-1864177395717192.jpg",
  "051": "051-1862905172511081.jpg",
  "052": "052-1858447169623548.jpg",
  "053": "053-1858447166290215.jpg",
  "054": "054-1858447162956882.jpg",
  "055": "055-1858447159623549.jpg",
  "056": "056-1858447156290216.jpg",
  "057": "057-1858447152956883.jpg",
  "058": "058-1858447149623550.jpg",
  "059": "059-1858447146290217.jpg",
  "060": "060-1858447142956884.jpg",
  "061": "061-1858447139623551.jpg",
  "062": "062-1853256840142581.jpg",
  "063": "063-1850200353781563.jpg",
  "064": "064-1849411937193738.jpg",
  "065": "065-1848251960643069.jpg",
  "066": "066-1848251957309736.jpg",
  "067": "067-1848251953976403.jpg",
  "068": "068-1848251950643070.jpg",
  "069": "069-1848251947309737.jpg",
  "070": "070-1848251943976404.jpg",
  "071": "071-1848251940643071.jpg",
  "072": "072-1848251937309738.jpg",
  "073": "073-1848251933976405.jpg",
};

const imgPath = (n: number) => `/products/${IMAGE_MAP[String(n).padStart(3, "0")]}`;
/**
 * كتالوج المتجر — مبني بالكامل من صور مجلد Google Drive (72 صورة إعلانية).
 * كل المواصفات والأسعار منقولة من الإعلانات نفسها دون أي إضافة.
 * الأرقام في imgs تمثل رقم الملف في public/products (مثلاً 2 => 002.jpg).
 */

export type CategorySlug =
  | "dell-latitude"
  | "hp-probook"
  | "lenovo-thinkpad"
  | "dell-precision";

export type ProductType = "business" | "touch" | "convertible" | "workstation";

export const TYPE_LABELS: Record<ProductType, string> = {
  business: "لابتوب أعمال",
  touch: "شاشة لمس",
  convertible: "2 في 1 (يدور 360°)",
  workstation: "محطة عمل",
};

export interface Category {
  slug: CategorySlug;
  name: string;
  nameEn: string;
  description: string;
  cover: number;
}

export const CATEGORIES: Category[] = [
  {
    slug: "dell-latitude",
    name: "لابتوبات Dell Latitude",
    nameEn: "Dell Latitude",
    description:
      "سلسلة Latitude للأعمال والدراسة: موديلات 5570 و5580 و5590 و5410 و5520 و5430 و5530 و7400 وE7470 بمعالجات Intel Core i5 وi7.",
    cover: 11,
  },
  {
    slug: "hp-probook",
    name: "لابتوبات HP ProBook",
    nameEn: "HP ProBook",
    description:
      "أجهزة HP ProBook العملية: موديلات 430 وَ640 وَ650 بأجيال مختلفة، بعضها بشاشة لمس، وكلها بذاكرة SSD سريعة.",
    cover: 5,
  },
  {
    slug: "lenovo-thinkpad",
    name: "لابتوبات Lenovo ThinkPad",
    nameEn: "Lenovo ThinkPad",
    description:
      "ThinkPad Yoga X390 القابل للدوران 360°، وThinkPad T570 بشاشة لمس، وThinkPad T580 بمعالج Core i7.",
    cover: 13,
  },
  {
    slug: "dell-precision",
    name: "محطات عمل Dell Precision",
    nameEn: "Dell Precision",
    description:
      "Dell Precision 3551 لبرامج التصميم والهندسة (AutoCAD وSolidWorks وغيرها) مع ذاكرة 16GB وكرت NVIDIA Quadro.",
    cover: 9,
  },
];

interface Raw {
  id: string;
  brand: "Dell" | "HP" | "Lenovo";
  series: string;
  model: string;
  cat: CategorySlug;
  type: ProductType;
  cpu: "i5" | "i7";
  gen: number;
  screen: string;
  ssd: number;
  ram: number;
  gpu: string;
  price: number;
  imgs: number[];
  variant?: string;
  extra?: string;
}

const RAW: Raw[] = [
  // ---------- HP ProBook ----------
  { id: "hp-probook-430-g6", brand: "HP", series: "ProBook", model: "430 G6", cat: "hp-probook", type: "touch", cpu: "i5", gen: 8, screen: '13.3" FHD لمس', ssd: 256, ram: 8, gpu: "4GB Shared", price: 320000, imgs: [2, 16, 37, 46, 50, 54] },
  { id: "hp-probook-650-i5-g4", brand: "HP", series: "ProBook", model: "650", cat: "hp-probook", type: "business", cpu: "i5", gen: 4, screen: '15.6" HD', ssd: 256, ram: 8, gpu: "4GB Shared", price: 210000, imgs: [3], extra: "ضمان شهر استبدال وWindows 11 مفعّل وجاهز حسب الإعلان." },
  { id: "hp-probook-650-g5-i7", brand: "HP", series: "ProBook", model: "650 G5", cat: "hp-probook", type: "business", cpu: "i7", gen: 8, screen: '15.6" FHD', ssd: 256, ram: 8, gpu: "4GB Shared", price: 380000, imgs: [5, 20, 35] },
  { id: "hp-probook-650-g5-i5", brand: "HP", series: "ProBook", model: "650 G5", cat: "hp-probook", type: "business", cpu: "i5", gen: 8, screen: '15.6" FHD', ssd: 256, ram: 8, gpu: "Intel UHD 4GB Shared", price: 325000, imgs: [24, 29, 47, 60, 64, 70] },
  { id: "hp-probook-640-g5", brand: "HP", series: "ProBook", model: "640 G5", cat: "hp-probook", type: "business", cpu: "i5", gen: 8, screen: '14.1" HD', ssd: 256, ram: 8, gpu: "4GB Shared", price: 300000, imgs: [10, 17, 30, 49, 51, 61] },
  { id: "hp-probook-640-g2", brand: "HP", series: "ProBook", model: "640 G2", cat: "hp-probook", type: "business", cpu: "i5", gen: 6, screen: '14.1" HD', ssd: 256, ram: 8, gpu: "4GB Shared", price: 240000, imgs: [27] },
  { id: "hp-probook-640-g3", brand: "HP", series: "ProBook", model: "640 G3", cat: "hp-probook", type: "business", cpu: "i5", gen: 7, screen: '14.1" HD', ssd: 256, ram: 8, gpu: "4GB Shared", price: 250000, imgs: [44, 59, 63, 66], extra: "موصوف في الإعلان بأنه مستعمل أمريكي." },
  { id: "hp-probook-640-g4", brand: "HP", series: "ProBook", model: "640 G4", cat: "hp-probook", type: "business", cpu: "i5", gen: 7, screen: '14.1" HD', ssd: 256, ram: 8, gpu: "4GB Shared", price: 275000, imgs: [69] },
  { id: "hp-probook-650-g2-shared", brand: "HP", series: "ProBook", model: "650 G2", cat: "hp-probook", type: "business", cpu: "i5", gen: 6, screen: '15.6" FHD', ssd: 256, ram: 8, gpu: "4GB Shared", price: 260000, imgs: [48, 58, 72], variant: "كرت مشترك 4GB" },
  { id: "hp-probook-650-g2-gpu", brand: "HP", series: "ProBook", model: "650 G2", cat: "hp-probook", type: "business", cpu: "i5", gen: 6, screen: '15.6" FHD', ssd: 256, ram: 8, gpu: "كرت خارجي 2GB", price: 300000, imgs: [32], variant: "كرت شاشة خارجي 2GB" },

  // ---------- Dell Latitude ----------
  { id: "dell-latitude-7400-i7", brand: "Dell", series: "Latitude", model: "7400", cat: "dell-latitude", type: "business", cpu: "i7", gen: 8, screen: '14.1" FHD', ssd: 256, ram: 8, gpu: "4GB Shared", price: 330000, imgs: [4, 19, 33] },
  { id: "dell-latitude-7400-i5", brand: "Dell", series: "Latitude", model: "7400", cat: "dell-latitude", type: "business", cpu: "i5", gen: 8, screen: '14.1" FHD', ssd: 256, ram: 8, gpu: "4GB Shared", price: 300000, imgs: [12, 23, 31] },
  { id: "dell-latitude-5590", brand: "Dell", series: "Latitude", model: "5590", cat: "dell-latitude", type: "business", cpu: "i5", gen: 8, screen: '15.6" FHD', ssd: 256, ram: 8, gpu: "4GB Shared", price: 320000, imgs: [6, 18, 45, 53, 67] },
  { id: "dell-latitude-5580-i7", brand: "Dell", series: "Latitude", model: "5580", cat: "dell-latitude", type: "business", cpu: "i7", gen: 7, screen: '15.6" FHD', ssd: 256, ram: 8, gpu: "4GB Shared + 2GB NVIDIA", price: 375000, imgs: [7, 22, 34] },
  { id: "dell-latitude-5580-i5", brand: "Dell", series: "Latitude", model: "5580", cat: "dell-latitude", type: "business", cpu: "i5", gen: 7, screen: '15.6" FHD', ssd: 256, ram: 8, gpu: "4GB Shared", price: 280000, imgs: [42, 57, 62, 68] },
  { id: "dell-latitude-5570", brand: "Dell", series: "Latitude", model: "5570", cat: "dell-latitude", type: "business", cpu: "i5", gen: 6, screen: '15.6" FHD', ssd: 256, ram: 8, gpu: "4GB Shared", price: 250000, imgs: [41, 52, 65] },
  { id: "dell-latitude-5410", brand: "Dell", series: "Latitude", model: "5410", cat: "dell-latitude", type: "business", cpu: "i5", gen: 10, screen: '14.1" FHD', ssd: 256, ram: 8, gpu: "4GB Shared", price: 350000, imgs: [11, 21] },
  { id: "dell-latitude-5520", brand: "Dell", series: "Latitude", model: "5520", cat: "dell-latitude", type: "business", cpu: "i5", gen: 11, screen: '15.6" FHD', ssd: 256, ram: 8, gpu: "Intel UHD 4GB Shared", price: 450000, imgs: [14, 55] },
  { id: "dell-latitude-5430", brand: "Dell", series: "Latitude", model: "5430", cat: "dell-latitude", type: "business", cpu: "i5", gen: 12, screen: '14" FHD', ssd: 256, ram: 8, gpu: "Intel Iris Xe", price: 450000, imgs: [8, 15, 38, 39, 40, 56], extra: "الجيل الثاني عشر من معالجات Intel." },
  { id: "dell-latitude-5530", brand: "Dell", series: "Latitude", model: "5530", cat: "dell-latitude", type: "business", cpu: "i5", gen: 12, screen: '15.6" FHD', ssd: 256, ram: 8, gpu: "4GB Iris Xe", price: 550000, imgs: [43], extra: "ضمان شهر استبدال حسب الإعلان." },
  { id: "dell-latitude-e7470", brand: "Dell", series: "Latitude", model: "E7470", cat: "dell-latitude", type: "business", cpu: "i5", gen: 6, screen: '14.1" FHD', ssd: 256, ram: 8, gpu: "4GB Shared", price: 240000, imgs: [71] },

  // ---------- Lenovo ThinkPad ----------
  { id: "lenovo-thinkpad-yoga-x390", brand: "Lenovo", series: "ThinkPad", model: "Yoga X390", cat: "lenovo-thinkpad", type: "convertible", cpu: "i7", gen: 8, screen: '14.1" FHD لمس x360', ssd: 256, ram: 16, gpu: "8GB Shared", price: 425000, imgs: [13, 25, 36], extra: "شاشة لمس تدور 360° مع دعم القلم كما يظهر في الإعلان." },
  { id: "lenovo-thinkpad-t570", brand: "Lenovo", series: "ThinkPad", model: "T570", cat: "lenovo-thinkpad", type: "touch", cpu: "i5", gen: 7, screen: '15.6" FHD لمس', ssd: 256, ram: 8, gpu: "4GB Shared", price: 300000, imgs: [28], extra: "ضمان شهر استبدال حسب الإعلان." },
  { id: "lenovo-thinkpad-t580", brand: "Lenovo", series: "ThinkPad", model: "T580", cat: "lenovo-thinkpad", type: "business", cpu: "i7", gen: 8, screen: '15.6" FHD', ssd: 256, ram: 8, gpu: "4GB Shared", price: 375000, imgs: [73], extra: "ضمان شهر استبدال وتوصيل سريع حسب الإعلان." },

  // ---------- Dell Precision ----------
  { id: "dell-precision-3551", brand: "Dell", series: "Precision", model: "3551", cat: "dell-precision", type: "workstation", cpu: "i7", gen: 10, screen: '15.6" FHD', ssd: 256, ram: 16, gpu: "Intel Graphics 8GB + NVIDIA Quadro 4GB", price: 700000, imgs: [9, 26], extra: "مناسب لبرامج AutoCAD وSolidWorks وRevit وMATLAB وغيرها حسب الإعلان." },
];

export interface Product {
  slug: string;
  name: string;
  brand: string;
  series: string;
  model: string;
  category: CategorySlug;
  type: ProductType;
  cpu: "i5" | "i7";
  cpuLabel: string;
  gen: number;
  screen: string;
  ssd: number;
  ram: number;
  gpu: string;
  price: number;
  images: string[];
  description: string;
  shortDescription: string;
  specSummary: string;
  specs: { label: string; value: string }[];
  isNew: boolean;
  isFeatured: boolean;
}

const ordinalAr: Record<number, string> = {
  4: "الرابع", 6: "السادس", 7: "السابع", 8: "الثامن", 10: "العاشر", 11: "الحادي عشر", 12: "الثاني عشر",
};


function buildName(r: Raw): string {
  const base = `${r.brand} ${r.series} ${r.model}`;
  const sameBase = RAW.filter((x) => `${x.brand} ${x.series} ${x.model}` === base);
  if (sameBase.length === 1) return base;
  const sameCpu = sameBase.filter((x) => x.cpu === r.cpu);
  let name = `${base} – Core ${r.cpu}`;
  if (sameCpu.length > 1 && r.variant) name += ` (${r.variant})`;
  return name;
}

// أحدث المنتجات: الأجيال الأحدث. الأكثر طلباً: لا توجد بيانات مبيعات، لذلك لا نعرض قسماً بهذا الاسم.
const FEATURED_IDS = new Set([
  "dell-latitude-5430",
  "lenovo-thinkpad-yoga-x390",
  "dell-precision-3551",
  "hp-probook-650-g5-i7",
  "dell-latitude-5580-i7",
  "hp-probook-430-g6",
  "dell-latitude-7400-i7",
  "lenovo-thinkpad-t580",
]);

export const PRODUCTS: Product[] = RAW.map((r) => {
  const name = buildName(r);
  const cpuLabel = `Intel Core ${r.cpu} – الجيل ${ordinalAr[r.gen] ?? r.gen}`;
  const specSummary = `Core ${r.cpu} Gen ${r.gen} • ${r.ram}GB RAM • ${r.ssd}GB SSD`;
  const specs = [
    { label: "المعالج", value: cpuLabel },
    { label: "حجم الشاشة", value: r.screen },
    { label: "مساحة التخزين", value: `${r.ssd} GB SSD` },
    { label: "الذاكرة العشوائية", value: `${r.ram} GB RAM` },
    { label: "كرت الشاشة", value: r.gpu },
  ];
  const shortDescription = `${r.screen} • ${specSummary}`;
  const description =
    `${name} بمعالج ${cpuLabel}، شاشة ${r.screen}، ذاكرة عشوائية ${r.ram}GB ومساحة تخزين ${r.ssd}GB SSD، وكرت شاشة ${r.gpu}.` +
    (r.extra ? ` ${r.extra}` : "") +
    ` المواصفات منقولة كما وردت في إعلان الجهاز لدى زورو للإلكترونيات.`;
  return {
    slug: r.id,
    name,
    brand: r.brand,
    series: r.series,
    model: r.model,
    category: r.cat,
    type: r.type,
    cpu: r.cpu,
    cpuLabel,
    gen: r.gen,
    screen: r.screen,
    ssd: r.ssd,
    ram: r.ram,
    gpu: r.gpu,
    price: r.price,
    images: r.imgs.map(imgPath),
    description,
    shortDescription,
    specSummary,
    specs,
    isNew: r.gen >= 10,
    isFeatured: FEATURED_IDS.has(r.id),
  };
});

export const ALL_IMAGES: { src: string; product: Product }[] = PRODUCTS.flatMap((p) =>
  p.images.map((src) => ({ src, product: p })),
);

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
export function productsByCategory(slug: CategorySlug): Product[] {
  return PRODUCTS.filter((p) => p.category === slug);
}
export function getRelated(p: Product, n = 4): Product[] {
  return PRODUCTS.filter((x) => x.slug !== p.slug && x.category === p.category)
    .sort((a, b) => Math.abs(a.price - p.price) - Math.abs(b.price - p.price))
    .slice(0, n);
}
