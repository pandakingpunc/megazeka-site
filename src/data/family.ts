export type Theme = "light" | "dark";

export type FamilyMember = {
  id: string;
  no: string;
  displayName: string;
  /** Chapter masthead: small "Megazeka" prefix above the big name. */
  showPrefix: boolean;
  titleName: string;
  task: string;
  taskLong: string;
  base: string;
  version: string;
  highlight: string;
  accent: string;
  accentDark?: string;
  onAccent: string;
  glyph: string;
  theme: Theme;
  /** Actual chapter background; dark for the two night chapters. */
  tint: string;
};

export const FAMILY: FamilyMember[] = [
  {
    id: "megazeka",
    no: "01",
    displayName: "Megazeka",
    showPrefix: false,
    titleName: "Megazeka",
    task: "Yazım düzeltme",
    taskLong: "Türkçe yazım düzeltme",
    base: "google/byt5-base + LoRA (r=16)",
    version: "v4",
    highlight: "Donmuş testte tam eşleşme %79,3; sözlük katmanıyla %81,6",
    accent: "#D6432A",
    onAccent: "#F1EBDD",
    glyph: "¶",
    theme: "light",
    tint: "#F2ECDF",
  },
  {
    id: "sayi",
    no: "02",
    displayName: "Megazeka-Sayı",
    showPrefix: true,
    titleName: "Sayı",
    task: "Sayı normalleştirme",
    taskLong: "Sözle yazılmış sayıları rakama çevirme (ITN)",
    base: "google/byt5-base + LoRA (r=32)",
    version: "v3.0",
    highlight: "Elle etiketlenmiş 627 gerçek cümlenin 602’si doğru",
    accent: "#2B49D9",
    onAccent: "#F1EBDD",
    glyph: "7",
    theme: "light",
    tint: "#E9EAF1",
  },
  {
    id: "denklem",
    no: "03",
    displayName: "Megazeka-Denklem",
    showPrefix: true,
    titleName: "Denklem",
    task: "Denklem çözme",
    taskLong: "Birinci dereceden denklemleri adım adım çözme",
    base: "Qwen2.5-1.5B-Instruct + QLoRA",
    version: "v1.0",
    highlight: "Test B’de 600/600, elle yazılmış 24 soruda 24/24",
    accent: "#D9A01C",
    accentDark: "#F0BE55",
    onAccent: "#171512",
    glyph: "x",
    theme: "dark",
    tint: "#171512",
  },
  {
    id: "kesir",
    no: "04",
    displayName: "Megazeka-Kesir",
    showPrefix: true,
    titleName: "Kesir",
    task: "Kesir çözme",
    taskLong: "Kesir işlemleri ve sözel kesir problemleri",
    base: "Qwen3.5-4B + QLoRA",
    version: "v2.0",
    highlight: "120 soruluk kör sınavda 119 doğru son değer (%99,2)",
    accent: "#1E7C5D",
    onAccent: "#F1EBDD",
    glyph: "½",
    theme: "light",
    tint: "#E8EDE6",
  },
  {
    id: "dikte",
    no: "05",
    displayName: "Megazeka-Dikte",
    showPrefix: true,
    titleName: "Dikte",
    task: "Dikte temizleme",
    taskLong: "Dikte metnini temizleme",
    base: "Qwen3.5-4B + QLoRA",
    version: "v1.6",
    highlight: "kor2 WER 0,073 · 5 gerçek küme ort. 0,155",
    accent: "#8A3F9B",
    accentDark: "#C79BE0",
    onAccent: "#F1EBDD",
    glyph: "…",
    theme: "dark",
    tint: "#191319",
  },
  {
    id: "pi",
    no: "06",
    displayName: "Megazeka-Pi",
    showPrefix: true,
    titleName: "Pi",
    task: "Çember ve daire",
    taskLong: "Çember ve daire problemleri, π kuralıyla",
    base: "Qwen3.5-4B + QLoRA",
    version: "v1.0",
    highlight: "Kör testte 118/120, π kuralı ihlali 0",
    accent: "#0F8793",
    onAccent: "#F1EBDD",
    glyph: "π",
    theme: "light",
    tint: "#E4EEEA",
  },
  {
    id: "svg",
    no: "07",
    displayName: "Megazeka-SVG",
    showPrefix: true,
    titleName: "SVG",
    task: "SVG çizme",
    taskLong: "Görselden ve yazıdan SVG çizme",
    base: "google/gemma-4-E4B-it + LoRA",
    version: "v1.2 (beta)",
    highlight: "Hedefe ulaşılamadı: ön plan IoU 0,30",
    accent: "#C1437A",
    onAccent: "#F1EBDD",
    glyph: "◇",
    theme: "light",
    tint: "#F2E7E9",
  },
];

export const NAV_ITEMS = [
  { id: "aile", label: "Aile" },
  { id: "uzmanlar", label: "Uzmanlar" },
  { id: "asistan", label: "Asistan" },
  { id: "yontem", label: "Yöntem" },
] as const;

export const AUTHOR = {
  name: "Mustafa Karatüm",
  handle: "pandakingpunc",
  github: "https://github.com/pandakingpunc",
  orcid: "0009-0006-7053-2872",
  orcidUrl: "https://orcid.org/0009-0006-7053-2872",
};

export const ASISTAN_REPO = "https://github.com/pandakingpunc/megazeka-asistan";
