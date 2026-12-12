export type ModelCategory = "dil" | "matematik" | "gorsel";

export interface ModelLink {
  label: string;
  url: string;
  note?: string;
}

export interface ModelEntry {
  id: string;
  index: string;
  roman: string;
  name: string;
  shortName: string;
  subtitle: string;
  task: string;
  category: ModelCategory;
  categoryLabel: string;
  baseModel: string;
  adapter: string;
  version: string;
  status: "active" | "beta-halted";
  headlineMetric: string;
  headlineShort: string;
  /** 0..1 normalized value purely for the subtle visual meter in the index ledger */
  meterValue: number;
  meterLabel: string;
  meterInverted?: boolean;
  hardware?: string;
  trainingDuration?: string;
  trainingMinutes?: number;
  datasetSize?: string;
  license: string;
  links: ModelLink[];
  /** Polar angle (deg) on the hero compass drafting plate */
  angle: number;
  glyph: string;
}

export const MODELS: ModelEntry[] = [
  {
    id: "megazeka",
    index: "01",
    roman: "I",
    name: "Megazeka",
    shortName: "Megazeka",
    subtitle: "Türkçe yazım atölyesi",
    task: "Türkçe yazım düzeltme",
    category: "dil",
    categoryLabel: "Dil & Metin",
    baseModel: "google/byt5-base",
    adapter: "LoRA (r=16)",
    version: "v4",
    status: "active",
    headlineMetric: "Donmuş testte tam eşleşme %79,3, sözlük katmanıyla %81,6",
    headlineShort: "%81,6 tam eşleşme",
    meterValue: 0.816,
    meterLabel: "%81,6 (+sözlük)",
    datasetSize: "70.831 çift · 7.000 adım",
    license: "Kod MIT; Common Voice cümleleri CC0-1.0",
    links: [
      { label: "GitHub", url: "https://github.com/pandakingpunc/megazeka" },
      {
        label: "Model (HF)",
        url: "https://huggingface.co/pandakingpunc/megazeka-byt5-tr-spellfix",
        note: 'eski sürümler: revision="v3.2" … "v1"',
      },
      {
        label: "Veri kümesi",
        url: "https://huggingface.co/datasets/pandakingpunc/megazeka-tr-spellfix-pairs",
      },
    ],
    angle: -90,
    glyph: "ı→i",
  },
  {
    id: "megazeka-sayi",
    index: "02",
    roman: "II",
    name: "Megazeka-Sayı",
    shortName: "Sayı",
    subtitle: "Türkçe sayı normalleştirici",
    task: "Sözle yazılmış sayıları rakama çevirme (ITN)",
    category: "dil",
    categoryLabel: "Dil & Metin",
    baseModel: "google/byt5-base",
    adapter: "LoRA (r=32)",
    version: "v3.0",
    status: "active",
    headlineMetric: "Elle etiketlenmiş 627 gerçek cümlenin 602'si doğru",
    headlineShort: "602 / 627 doğru",
    meterValue: 602 / 627,
    meterLabel: "602/627 (%96,0)",
    hardware: "RTX 4060 (8 GB)",
    trainingDuration: "~3 sa 40 dk",
    trainingMinutes: 220,
    datasetSize: "142.439 satır · 9.000 adım",
    license: "Kod ve LoRA MIT; taban Apache-2.0; Common Voice CC0-1.0",
    links: [
      { label: "GitHub", url: "https://github.com/pandakingpunc/megazeka-sayi" },
      {
        label: "Model (HF)",
        url: "https://huggingface.co/pandakingpunc/megazeka-sayi-byt5-tr-itn",
      },
      {
        label: "Veri kümesi",
        url: "https://huggingface.co/datasets/pandakingpunc/megazeka-sayi-tr-itn-pairs",
      },
    ],
    angle: -38.6,
    glyph: "7",
  },
  {
    id: "megazeka-denklem",
    index: "03",
    roman: "III",
    name: "Megazeka-Denklem",
    shortName: "Denklem",
    subtitle: "Türkçe adım adım denklem çözücü",
    task: "Birinci dereceden denklemleri adım adım çözme",
    category: "matematik",
    categoryLabel: "Matematik",
    baseModel: "Qwen2.5-1.5B-Instruct",
    adapter: "QLoRA (4-bit, Unsloth)",
    version: "v1.0",
    status: "active",
    headlineMetric: "Test B'de 600/600, elle yazılmış 24 soruda 24/24",
    headlineShort: "600/600 · 24/24",
    meterValue: 1,
    meterLabel: "600/600 (Test B)",
    hardware: "RTX 4060 (8 GB)",
    trainingDuration: "~65 dk",
    trainingMinutes: 65,
    license: "Kod MIT; adaptör Apache-2.0; veri CC0-1.0",
    links: [
      { label: "GitHub", url: "https://github.com/pandakingpunc/megazeka-denklem" },
      {
        label: "Model (HF)",
        url: "https://huggingface.co/pandakingpunc/megazeka-denklem-qwen2.5-1.5b-tr",
      },
      {
        label: "Veri kümesi",
        url: "https://huggingface.co/datasets/pandakingpunc/megazeka-denklem-tr-steps",
      },
    ],
    angle: 12.8,
    glyph: "x",
  },
  {
    id: "megazeka-kesir",
    index: "04",
    roman: "IV",
    name: "Megazeka-Kesir",
    shortName: "Kesir",
    subtitle: "Türkçe adım adım kesir çözücü",
    task: "Kesir işlemleri ve sözel kesir problemleri",
    category: "matematik",
    categoryLabel: "Matematik",
    baseModel: "Qwen2.5-1.5B-Instruct",
    adapter: "QLoRA (r=16, α=32)",
    version: "v1.0",
    status: "active",
    headlineMetric: "120 soruluk kör sınavda 103 doğru son değer (%85,8)",
    headlineShort: "103 / 120 (%85,8)",
    meterValue: 103 / 120,
    meterLabel: "103/120 (%85,8)",
    hardware: "RTX 4060 (8 GB)",
    trainingDuration: "~1 sa 45 dk",
    trainingMinutes: 105,
    datasetSize: "18.000 örnek × 2 geçiş",
    license: "Kod MIT; adaptör Apache-2.0; veri CC0-1.0",
    links: [
      { label: "GitHub", url: "https://github.com/pandakingpunc/megazeka-kesir" },
      {
        label: "Model (HF)",
        url: "https://huggingface.co/pandakingpunc/megazeka-kesir-qwen2.5-1.5b-tr",
      },
      {
        label: "Veri kümesi",
        url: "https://huggingface.co/datasets/pandakingpunc/megazeka-kesir-tr-steps",
      },
    ],
    angle: 64.2,
    glyph: "¾",
  },
  {
    id: "megazeka-dikte",
    index: "05",
    roman: "V",
    name: "Megazeka-Dikte",
    shortName: "Dikte",
    subtitle: "Türkçe dikte temizleme",
    task: "Dikte metnini temizleme",
    category: "dil",
    categoryLabel: "Dil & Metin",
    baseModel: "Qwen3.5-4B",
    adapter: "QLoRA (r=16, α=32)",
    version: "v1.4",
    status: "active",
    headlineMetric: "kor2 kör kümesinde WER 0,085",
    headlineShort: "WER 0,085 (kor2)",
    meterValue: 1 - 0.085,
    meterLabel: "WER 0,085 ↓",
    meterInverted: true,
    hardware: "Colab L4",
    trainingDuration: "2 sa 22 dk",
    trainingMinutes: 142,
    datasetSize: "14.632 sentetik örnek · 1.830 adım",
    license: "Kod, veri ve adaptör MIT; taban Apache-2.0",
    links: [
      { label: "GitHub", url: "https://github.com/pandakingpunc/megazeka-dikte" },
      { label: "LoRA (HF)", url: "https://huggingface.co/pandakingpunc/megazeka-dikte-tr" },
      {
        label: "GGUF (HF)",
        url: "https://huggingface.co/pandakingpunc/megazeka-dikte-tr-GGUF",
      },
      {
        label: "Veri kümesi",
        url: "https://huggingface.co/datasets/pandakingpunc/megazeka-dikte-tr-pairs",
      },
      {
        label: "Windows uygulaması",
        url: "https://github.com/pandakingpunc/megazeka-dikte-app",
      },
    ],
    angle: 115.6,
    glyph: "¶",
  },
  {
    id: "megazeka-pi",
    index: "06",
    roman: "VI",
    name: "Megazeka-Pi",
    shortName: "Pi",
    subtitle: "Türkçe adım adım çember ve daire çözücü",
    task: "Çember ve daire problemleri, π kuralıyla",
    category: "matematik",
    categoryLabel: "Matematik",
    baseModel: "unsloth/Qwen3.5-4B",
    adapter: "4-bit QLoRA (r=16, α=32)",
    version: "v1.0",
    status: "active",
    headlineMetric: "Kör testte 118/120, π kuralı ihlali 0",
    headlineShort: "118/120 · 0 ihlal",
    meterValue: 118 / 120,
    meterLabel: "118/120 (%98,3)",
    hardware: "Colab Pro L4",
    trainingDuration: "~78 dk",
    trainingMinutes: 78,
    datasetSize: "20.000 doğrulanmış örnek · 2.500 adım",
    license: "Kod MIT; adaptör Apache-2.0; veri CC0-1.0",
    links: [
      { label: "Model (HF)", url: "https://huggingface.co/pandakingpunc/megazeka-pi-tr" },
      {
        label: "Veri kümesi",
        url: "https://huggingface.co/datasets/pandakingpunc/megazeka-pi-tr-steps",
      },
    ],
    angle: 167,
    glyph: "π",
  },
  {
    id: "megazeka-svg",
    index: "07",
    roman: "VII",
    name: "Megazeka-SVG",
    shortName: "SVG",
    subtitle: "Görselden ve yazıdan SVG çizme denemesi",
    task: "Görselden ve yazıdan SVG çizme",
    category: "gorsel",
    categoryLabel: "Görsel / Deney",
    baseModel: "google/gemma-4-E4B-it",
    adapter: "LoRA (SFT + GRPO)",
    version: "v1.2 (beta)",
    status: "beta-halted",
    headlineMetric: "Hedefe ulaşılamadı: ön plan IoU 0,30",
    headlineShort: "IoU 0,30 · durduruldu",
    meterValue: 0.3,
    meterLabel: "IoU 0,30",
    datasetSize: "16.000 kanonik SVG (v1/v1.1)",
    license: "Kod MIT; LoRA ve GGUF Apache-2.0",
    links: [
      { label: "GitHub", url: "https://github.com/pandakingpunc/megazeka-svg" },
      { label: "LoRA (HF)", url: "https://huggingface.co/pandakingpunc/megazeka-svg" },
      {
        label: "GGUF + mmproj",
        url: "https://huggingface.co/pandakingpunc/megazeka-svg-GGUF",
      },
      {
        label: "Masaüstü uygulaması",
        url: "https://github.com/pandakingpunc/megazeka-svg-app",
      },
    ],
    angle: 218.4,
    glyph: "◇",
  },
];

export const AUTHOR = {
  name: "Mustafa Karatüm",
  handle: "pandakingpunc",
  orcid: "0009-0006-7053-2872",
  orcidUrl: "https://orcid.org/0009-0006-7053-2872",
  githubUrl: "https://github.com/pandakingpunc",
  hfUrl: "https://huggingface.co/pandakingpunc",
};

export const ASSISTANT = {
  id: "megazeka-asistan",
  name: "Megazeka-Asistan",
  version: "v0.1.0",
  platform: "Windows",
  url: "https://github.com/pandakingpunc/megazeka-asistan",
  downloadSize: "~7–10 GB",
};
