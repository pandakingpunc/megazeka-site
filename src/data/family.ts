export type ModelStatus = "stable" | "beta-stopped";

export type ProofLine = {
  input: string;
  output: string;
  note?: string;
};

export type FamilyMember = {
  id: string;
  no: string;
  tabLabel: string;
  shortName: string;
  displayName: string;
  task: string;
  taskLong: string;
  base: string;
  baseShort: string;
  version: string;
  metricShort: string;
  highlight: string;
  status: ModelStatus;
  statusLabel: string;
  verifyNote: string;
  proofLines: ProofLine[];
  repoUrl: string;
  primaryLinks: { label: string; href: string }[];
  keywords: string[];
};

export const FAMILY: FamilyMember[] = [
  {
    id: "megazeka",
    no: "01",
    tabLabel: "Yazım",
    shortName: "Megazeka v5",
    displayName: "Megazeka",
    task: "Yazım düzeltme",
    taskLong: "Türkçe yazım düzeltme",
    base: "google/byt5-base + LoRA (r=64)",
    baseShort: "ByT5-base · LoRA r=64 · GGUF",
    version: "v5",
    metricShort: "%87,6 (%88,2 sözlükle)",
    highlight: "Donmuş testte tam eşleşme %87,6; sözlük katmanıyla %88,2",
    status: "stable",
    statusLabel: "Kararlı",
    verifyNote:
      "Megazeka v5 | Donmuş test tam eşleşme %87,6, sözlükle %88,2 (WER %2,98) | 43,06M / 624,7M eğitilen parametre | LoRA + GGUF",
    proofLines: [
      { input: "gidicem", output: "gideceğim" },
      { input: "kılavyeyi evde unuttum", output: "klavyeyi evde unuttum" },
      { input: "Ankaraya", output: "Ankara’ya" },
    ],
    repoUrl: "https://github.com/pandakingpunc/megazeka",
    primaryLinks: [
      { label: "GitHub", href: "https://github.com/pandakingpunc/megazeka" },
      { label: "Model", href: "https://huggingface.co/pandakingpunc/megazeka-byt5-tr-spellfix" },
      { label: "GGUF", href: "https://huggingface.co/pandakingpunc/megazeka-byt5-tr-spellfix-GGUF" },
      { label: "Veri", href: "https://huggingface.co/datasets/pandakingpunc/megazeka-tr-spellfix-pairs" },
    ],
    keywords: ["yazım", "spellfix", "byt5", "lora", "gguf", "fonetik", "tk", "tkinter", "gidicem", "sözlük"],
  },
  {
    id: "sayi",
    no: "02",
    tabLabel: "Sayı",
    shortName: "Sayı v4.0",
    displayName: "Megazeka-Sayı",
    task: "Sayı normalleştirme",
    taskLong: "Sözle yazılmış sayıları rakama çevirme (ITN)",
    base: "google/byt5-base + LoRA (r=64)",
    baseShort: "ByT5-base · LoRA r=64 · GGUF",
    version: "v4.0",
    metricShort: "Kör %96,3 · 773/796 (%97,1)",
    highlight: "Yeni kör modern/ASR kümesinde %83,1 → %96,3 · 796 gerçek cümlenin 773’ü doğru",
    status: "stable",
    statusLabel: "Kararlı",
    verifyNote:
      "Megazeka-Sayı v4.0 | Yeni kör challenge4 %96,25 (v3.0: %83,12, yd 4,4× düştü) · 773/796 gerçek CV · challenge1–3 %100 | LoRA r=64 + GGUF",
    proofLines: [
      { input: "merkez bankası politika faizini yüzde kırk iki virgül beşe çekti", output: "merkez bankası politika faizini %42,5’e çekti" },
      { input: "saat sekiz saat sekiz buçukta orada olurum", output: "saat 8 saat 8.30’da orada olurum" },
      { input: "akşam yemeğini yedi", output: "akşam yemeğini yedi (değişmez)" },
    ],
    repoUrl: "https://github.com/pandakingpunc/megazeka-sayi",
    primaryLinks: [
      { label: "GitHub", href: "https://github.com/pandakingpunc/megazeka-sayi" },
      { label: "Model", href: "https://huggingface.co/pandakingpunc/megazeka-sayi-byt5-tr-itn" },
      { label: "GGUF", href: "https://huggingface.co/pandakingpunc/megazeka-sayi-byt5-tr-itn-GGUF" },
      { label: "Veri", href: "https://huggingface.co/datasets/pandakingpunc/megazeka-sayi-tr-itn-pairs" },
    ],
    keywords: ["sayı", "itn", "rakam", "tdk", "yedi", "fiil", "byt5", "gguf", "normalleştirme", "asr"],
  },
  {
    id: "denklem",
    no: "03",
    tabLabel: "Denklem",
    shortName: "Denklem v1.0",
    displayName: "Megazeka-Denklem",
    task: "Denklem çözme",
    taskLong: "Birinci dereceden denklemleri adım adım çözme",
    base: "Qwen2.5-1.5B-Instruct + QLoRA",
    baseShort: "Qwen2.5-1.5B · QLoRA",
    version: "v1.0",
    metricShort: "Test B 600/600 · 24/24",
    highlight: "Test B’de 600/600, elle yazılmış 24 soruda 24/24",
    status: "stable",
    statusLabel: "Kararlı",
    verifyNote:
      "Megazeka-Denklem v1.0 | Test A 498/500 · Test B 600/600 · Dağılım dışı 24/24 | RTX 4060 ~65 dk",
    proofLines: [
      { input: "bunu çözer misin 3(x+53)=4(x+62)", output: "3x + 159 = 4x + 248 -> -x = 89" },
      { input: "Sonuç", output: "x = -89" },
      { input: "Sağlama", output: "3·(-36) = -108, 4·(-27) = -108 (Eşit)" },
    ],
    repoUrl: "https://github.com/pandakingpunc/megazeka-denklem",
    primaryLinks: [
      { label: "GitHub", href: "https://github.com/pandakingpunc/megazeka-denklem" },
      { label: "Model", href: "https://huggingface.co/pandakingpunc/megazeka-denklem-qwen2.5-1.5b-tr" },
      { label: "Veri", href: "https://huggingface.co/datasets/pandakingpunc/megazeka-denklem-tr-steps" },
    ],
    keywords: ["denklem", "cebir", "qwen", "sağlama", "matematik", "adım adım"],
  },
  {
    id: "kesir",
    no: "04",
    tabLabel: "Kesir",
    shortName: "Kesir v2.0",
    displayName: "Megazeka-Kesir",
    task: "Kesir çözme",
    taskLong: "Kesir işlemleri ve sözel kesir problemleri",
    base: "unsloth/Qwen3.5-4B + QLoRA",
    baseShort: "Qwen3.5-4B · QLoRA",
    version: "v2.0",
    metricShort: "119 / 120 (%99,2)",
    highlight: "120 soruluk kör sınavda 119 doğru son değer (%99,2)",
    status: "stable",
    statusLabel: "Kararlı",
    verifyNote:
      "Megazeka-Kesir v2.0 | Kör sınav 119/120 (%99,2) · Çakışmasız 112/113 · Türkçe dışı yanıt 0 | Colab Pro L4",
    proofLines: [
      { input: "3/4 + 1/2", output: "Ortak payda 4 -> 3/4 + 2/4 -> Sonuç: 5/4" },
      { input: "(7/18 + 11/24) * 8/19 = ?", output: "Sonuç: 61/171" },
      { input: "Bir buçuk metrelik telin dokuzda dördü kaç metre?", output: "Sonuç: 2/3" },
    ],
    repoUrl: "https://github.com/pandakingpunc/megazeka-kesir",
    primaryLinks: [
      { label: "GitHub", href: "https://github.com/pandakingpunc/megazeka-kesir" },
      { label: "Model", href: "https://huggingface.co/pandakingpunc/megazeka-kesir-tr" },
      { label: "Veri", href: "https://huggingface.co/datasets/pandakingpunc/megazeka-kesir-tr-steps" },
    ],
    keywords: ["kesir", "payda", "rasyonel", "sözel", "qwen3.5", "problem"],
  },
  {
    id: "dikte",
    no: "05",
    tabLabel: "Dikte",
    shortName: "Dikte v1.6",
    displayName: "Megazeka-Dikte",
    task: "Dikte temizleme",
    taskLong: "Dikte metnini temizleme ve terim düzeltme",
    base: "Qwen3.5-4B + QLoRA (r=16, alfa=32)",
    baseShort: "Qwen3.5-4B · QLoRA",
    version: "v1.6",
    metricShort: "kor2 WER 0,073 · ort. 0,155",
    highlight: "kor2 WER 0,073 · 5 gerçek küme ort. 0,155 · 82/86 not",
    status: "stable",
    statusLabel: "Kararlı",
    verifyNote:
      "Megazeka-Dikte v1.6 | kor2 WER 0,073 · 5 gerçek küme ort. 0,155 · 82/86 kullanıcı notu | CC BY-NC-SA 4.0",
    proofLines: [
      {
        input: "raporu müdüre gönderdim bir de muhasebeye kopya atayım diyecektim ama boş ver onu sil",
        output: "Raporu müdüre gönderdim.",
      },
      {
        input: "kul- kullanma kılavuzunu bul- bulamadım da internetten bak- bakacağım",
        output: "Kullanma kılavuzunu bulamadım da internetten bakacağım.",
      },
      {
        input: "kodları gitapa attım verçelde otomatik yayınlandı",
        output: "Kodları GitHub’a attım, Vercel’de otomatik yayınlandı.",
        note: "not: Vercel, GitHub",
      },
    ],
    repoUrl: "https://github.com/pandakingpunc/megazeka-dikte",
    primaryLinks: [
      { label: "GitHub", href: "https://github.com/pandakingpunc/megazeka-dikte" },
      { label: "LoRA", href: "https://huggingface.co/pandakingpunc/megazeka-dikte-tr" },
      { label: "GGUF", href: "https://huggingface.co/pandakingpunc/megazeka-dikte-tr-GGUF" },
      { label: "Veri", href: "https://huggingface.co/datasets/pandakingpunc/megazeka-dikte-tr-pairs" },
      { label: "Windows uygulaması", href: "https://github.com/pandakingpunc/megazeka-dikte-app" },
    ],
    keywords: ["dikte", "whisper", "wer", "gguf", "ses", "konuşma", "terim", "not", "windows"],
  },
  {
    id: "pi",
    no: "06",
    tabLabel: "Pi",
    shortName: "Pi v1.0",
    displayName: "Megazeka-Pi",
    task: "Çember ve daire",
    taskLong: "Çember ve daire problemleri, katı π kuralıyla",
    base: "unsloth/Qwen3.5-4B + QLoRA",
    baseShort: "Qwen3.5-4B · QLoRA",
    version: "v1.0",
    metricShort: "118 / 120 · π ihlali 0",
    highlight: "Kör testte 118/120, eğitim dışı 56/56, π kuralı ihlali 0",
    status: "stable",
    statusLabel: "Kararlı",
    verifyNote:
      "Megazeka-Pi v1.0 | Kör gercek1 118/120 · Eğitim dışı 56/56 · 368/368 ara eşitlik · π ihlali 0",
    proofLines: [
      { input: "Yarıçapı 7 cm olan dairenin alanı? (π = 3)", output: "Cevap: 147 cm²" },
      { input: "r = 6 cm olan dairenin alanı?", output: "Cevap: 36π cm² (π verilmediği için bırakılır)" },
      { input: "r = 9 cm, merkez açısı 120° dilimin çevresi?", output: "Cevap: 6π + 18 cm" },
    ],
    repoUrl: "https://github.com/pandakingpunc/megazeka-pi",
    primaryLinks: [
      { label: "GitHub", href: "https://github.com/pandakingpunc/megazeka-pi" },
      { label: "Model", href: "https://huggingface.co/pandakingpunc/megazeka-pi-tr" },
      { label: "Veri", href: "https://huggingface.co/datasets/pandakingpunc/megazeka-pi-tr-steps" },
    ],
    keywords: ["pi", "çember", "daire", "alan", "çevre", "dilim", "yarıçap", "geometri"],
  },
  {
    id: "decision",
    no: "07",
    tabLabel: "Karar Flash",
    shortName: "Decision Flash",
    displayName: "Megazeka-Decision Flash",
    task: "Hızlı karar",
    taskLong: "Tek geçişte kalibre Türkçe karar (1,88B hafif sürüm)",
    base: "Mapika/decider-2b (Qwen3.5-2B) + LoRA (r=32)",
    baseShort: "Qwen3.5-2B · LoRA r=32 · GGUF",
    version: "flash-v1",
    metricShort: "test %82,9 · ECE 0,031 · kör %86",
    highlight: "test_in %73,9 → %82,9 (+9,0 puan) · ECE 4,8× iyileşti · GGUF F16/Q8_0 kör %87",
    status: "stable",
    statusLabel: "Kararlı",
    verifyNote:
      "Megazeka-Decision Flash v1 | test_in %82,88 (ECE 0,0310, 4,8× iyi) · kör %86,0 (GGUF F16/Q8_0 %87,0) · simetri %97,22 | LoRA r=32 + GGUF",
    proofLines: [
      {
        input: "Kredi kartımdan 1.490 TL iki defa çekilmiş, fazla çekimin iadesini rica ediyorum.",
        output: "odeme_fatura (%96,3)",
        note: "choice · Q8_0",
      },
      {
        input: "Müşteri mevcut siparişini tamamen iptal etmek istiyor mu?",
        output: "hayır (%95,6)",
        note: "noul · Q8_0",
      },
      {
        input: "Parmak iziyle girerken ekran beyaz kalıyor ve 3 sn sonra kapanıyor (iOS 19.2).",
        output: "mobil_teknik (%92,9)",
        note: "choice · Q8_0",
      },
    ],
    repoUrl: "https://github.com/pandakingpunc/megazeka-decision",
    primaryLinks: [
      { label: "GitHub", href: "https://github.com/pandakingpunc/megazeka-decision" },
      { label: "LoRA", href: "https://huggingface.co/pandakingpunc/megazeka-decision-flash" },
      { label: "GGUF", href: "https://huggingface.co/pandakingpunc/megazeka-decision-flash-GGUF" },
      { label: "Veri", href: "https://huggingface.co/datasets/pandakingpunc/megazeka-decision-tr" },
    ],
    keywords: [
      "karar",
      "decision",
      "flash",
      "olasılık",
      "kalibrasyon",
      "ece",
      "brier",
      "simetri",
      "system one",
      "decider",
      "qwen3.5",
      "gguf",
      "yönlendirme",
      "choice",
      "noul",
      "score",
    ],
  },
  {
    id: "decision-pro",
    no: "08",
    tabLabel: "Karar Pro",
    shortName: "Decision Pro",
    displayName: "Megazeka-Decision Pro",
    task: "Yüksek doğruluklu karar",
    taskLong: "Çift yönlü tek geçişte kalibre Türkçe karar + çok-kipli /v1/systemone",
    base: "t-tech/T-Decision-1-4B (Qwen3.5-4B, is_causal=False) + LoRA (r=32)",
    baseShort: "T-Decision-1-4B · LoRA r=32 · GGUF + mmproj",
    version: "pro-v1",
    metricShort: "kör %98 (Q4 %99) · test %89,6 · sim %100",
    highlight: "kor_test %98,0 (Brier 0,0098, Flash’tan 15× düşük) · simetri 36/36 · 55 ms/soru",
    status: "stable",
    statusLabel: "Kararlı",
    verifyNote:
      "Megazeka-Decision Pro v1 | test_in %89,62 · kör %98,0 (Q8_0 %98,0 Brier 0,0095 / Q4_K_M+mmproj %99,0, 54,6 ms/s) · simetri %100 (36/36) · native /v1/systemone",
    proofLines: [
      {
        input: "849201 numaralı siparişimde kredi kartımdan 1.490 TL iki defa çekilmiş, fazla çekimin iadesini rica ediyorum.",
        output: "odeme_fatura (%94,4)",
        note: "choice · Q8_0 /v1/systemone",
      },
      {
        input: "Müşteri mevcut siparişini tamamen iptal etmek istiyor mu?",
        output: "hayır (%96,2)",
        note: "noul · Q8_0 /v1/systemone",
      },
      {
        input: "ya kardesim 5 gundur subede bekliyo kargo bi turlu dagitima cikmadi",
        output: "teslimat (%94,1)",
        note: "choice · Q8_0 /v1/systemone",
      },
    ],
    repoUrl: "https://github.com/pandakingpunc/megazeka-decision",
    primaryLinks: [
      { label: "GitHub", href: "https://github.com/pandakingpunc/megazeka-decision" },
      { label: "LoRA", href: "https://huggingface.co/pandakingpunc/megazeka-decision-pro" },
      { label: "GGUF + mmproj", href: "https://huggingface.co/pandakingpunc/megazeka-decision-pro-GGUF" },
      { label: "Veri (v2.0)", href: "https://huggingface.co/datasets/pandakingpunc/megazeka-decision-tr" },
    ],
    keywords: [
      "karar",
      "decision",
      "pro",
      "t-decision",
      "systemone",
      "system one",
      "non-causal",
      "mmproj",
      "multimodal",
      "olasılık",
      "kalibrasyon",
      "brier",
      "simetri",
      "qwen3.5",
      "gguf",
      "llama.cpp",
      "choice",
      "noul",
      "score",
    ],
  },
  {
    id: "base-ters",
    no: "09",
    tabLabel: "Base-Ters",
    shortName: "Base-Ters v1.0",
    displayName: "Megazeka-Base-Ters",
    task: "Geriye dil modeli",
    taskLong: "Önceki Türkçe kelimeyi tahmin eden sıfırdan 117,2M ikiz base deney",
    base: "Sıfırdan Modern GPT-1 (117,2M · RoPE + RMSNorm + SwiGLU · 32K TR BPE)",
    baseShort: "Sıfırdan GPT-1 · 117,2M · BF16",
    version: "v1.0",
    metricShort: "BPB 0,903 (Δ +0,00002) · PPL 26,8",
    highlight: "2.567 kesilmemiş test belgesinde makro simetri (p=0,199, %51,2 belge galibiyeti) · kökte -3,24 / ekte +2,70 nats çaprazlama",
    status: "stable",
    statusLabel: "Kararlı",
    verifyNote:
      "Megazeka-Base-Ters v1.0 | 117,2M sıfırdan Geri (R2L) & İleri (L2R) ikiz · 2,36B FineWeb-2 TR token | BPB 0,90277 vs 0,90275 (p=0,199) · 42 minimal çift %95,2 / %100 · Zenodo DOI 10.5281/zenodo.25693980",
    proofLines: [
      {
        input: "…dedi ve kapıyı çarpıp çıktı.",
        output: "…yolculardan biri, önünde diz çökerek, \"Böyle bir şey yok, böyle bir şey yok\" dedi ve kapıyı çarpıp çıktı.",
        note: "sağdan sola ←",
      },
      {
        input: "…şeklinde açıklamalarda bulundu.",
        output: "…hedefleri için çalışmaya devam edeceklerini belirten Yıldırım, “Hep birlikte lige en iyi şekilde hazırlanıp…” şeklinde açıklamalarda bulundu.",
        note: "sağdan sola ←",
      },
      {
        input: "…diyerek sözlerini tamamladı.",
        output: "…gayretlerinin kendileri için çok değerli olduğunu ifade eden Selçuk, “Türkiye’nin kalkınması… için tüm imkanlarımızı seferber etmeye devam ediyoruz” diyerek sözlerini tamamladı.",
        note: "sağdan sola ←",
      },
    ],
    repoUrl: "https://github.com/pandakingpunc/megazeka-base-ters",
    primaryLinks: [
      { label: "GitHub", href: "https://github.com/pandakingpunc/megazeka-base-ters" },
      { label: "HF (BF16 safetensors)", href: "https://huggingface.co/pandakingpunc/megazeka-base-ters" },
      { label: "Zenodo Makale (DOI)", href: "https://zenodo.org/records/25693981" },
    ],
    keywords: [
      "ters",
      "base",
      "geri",
      "backward",
      "r2l",
      "l2r",
      "zamanın oku",
      "arrow of time",
      "gpt-1",
      "117m",
      "morfoloji",
      "kök",
      "ek",
      "sov",
      "fineweb-2",
      "bpe",
      "safetensors",
      "zenodo",
      "makale",
      "doi",
    ],
  },
  {
    id: "latex",
    no: "10",
    tabLabel: "LaTeX",
    shortName: "LaTeX v1.0",
    displayName: "Megazeka-LaTeX",
    task: "Türkçe → LaTeX",
    taskLong: "Türkçe matematik/fizik ifadeleri ve karma metin/tabloları derlenebilir LaTeX’e çevirme",
    base: "unsloth/Qwen3.5-4B + QLoRA (r=32)",
    baseShort: "Qwen3.5-4B · QLoRA r=32 · GGUF",
    version: "v1.0",
    metricShort: "Kör %99,5 · Formül %100 · ~73 tok/sn",
    highlight: "200 izole kör soruda KaTeX %37,0 → %99,5 (formül 100/100, çıplak 45/45) · SymPy %87,1",
    status: "stable",
    statusLabel: "Kararlı",
    verifyNote:
      "Megazeka-LaTeX v1.0 | 200 izole kör test: KaTeX %99,5 (formül 100/100, metin 99/100, çıplak 45/45), Saf Disiplin %100, SymPy %87,1 | RTX 4060 Q4_K_M canlı app 16/16 (~73 tok/sn) | CC BY-NC-SA 4.0",
    proofLines: [
      {
        input: "Sıfırdan sonsuza e üzeri eksi x kare dx integrali eşittir karekök pi bölü iki",
        output: "\\int_{0}^{\\infty} e^{-x^2} \\, dx = \\frac{\\sqrt{\\pi}}{2}",
        note: "597 ms · 72,9 tok/sn",
      },
      {
        input: "karekok icinde a kare arti b kare bolu 2a (çıplak, gürültülü)",
        output: "\\frac{\\sqrt{a^2 + b^2}}{2a}",
        note: "352 ms · çıplak girdi",
      },
      {
        input: "2026 yılında Ar-Ge bütçesi %18 arttı; R&D_2026 #4 raporu 12 kişiyle paylaşıldı.",
        output: "2026 yılında Ar-Ge bütçesi \\%18 arttı; R\\&D\\_2026 \\#4 raporu 12 kişiyle paylaşıldı.",
        note: "koruma negatifi · %100",
      },
    ],
    repoUrl: "https://github.com/pandakingpunc/megazeka-latex",
    primaryLinks: [
      { label: "GitHub", href: "https://github.com/pandakingpunc/megazeka-latex" },
      { label: "Uygulama", href: "https://github.com/pandakingpunc/megazeka-latex-app" },
      { label: "LoRA", href: "https://huggingface.co/pandakingpunc/megazeka-latex-tr" },
      { label: "GGUF", href: "https://huggingface.co/pandakingpunc/megazeka-latex-tr-GGUF" },
      { label: "Veri", href: "https://huggingface.co/datasets/pandakingpunc/megazeka-latex-tr-pairs" },
    ],
    keywords: [
      "latex",
      "katex",
      "sympy",
      "formül",
      "tablo",
      "tabular",
      "align",
      "qwen3.5",
      "gguf",
      "dizgi",
      "app",
      "matematik",
      "fizik",
    ],
  },
  {
    id: "lean",
    no: "11",
    tabLabel: "Lean 4",
    shortName: "Lean v1.0",
    displayName: "Megazeka-Lean",
    task: "Türkçe → Lean 4",
    taskLong: "Türkçe matematik ifadelerini Lean 4 (Mathlib4) teoremine çevirme ve 0-sorry ispatlama",
    base: "unsloth/Qwen3.5-4B + QLoRA (r=32)",
    baseShort: "Qwen3.5-4B · QLoRA r=32 · GGUF",
    version: "v1.0",
    metricShort: "Kör %87,0 · BEq+ %74,0 · İfade %96,4",
    highlight: "200 izole kör soruda gerçek Lean 4 %87,0 (ifade %96,4, ispat %75,6, çıplak %91,1) · BEq+ %74,0",
    status: "stable",
    statusLabel: "Kararlı",
    verifyNote:
      "Megazeka-Lean v1.0 | 200 izole kör test (Lean 4 v4.37.1 + Mathlib4): Genel %87,0 / BEq+ %74,0 (ifade %96,4, ispat %75,6, çıplak %91,1, Saf Disiplin %100; ayıklanmış taban %47,0 / %37,5) | RTX 4060 Q4_K_M 62,9–72 tok/sn | CC BY-NC-SA 4.0",
    proofLines: [
      {
        input: "Her a, b, c, d reel sayısı için (a * c + b * d)² ≤ (a² + b²) * (c² + d²) eşitsizliğini kanıtla.",
        output: "theorem cauchy_schwarz_2d (a b c d : ℝ) : (a * c + b * d) ^ 2 ≤ (a ^ 2 + b ^ 2) * (c ^ 2 + d ^ 2) := by nlinarith [sq_nonneg (a * d - b * c)]",
        note: "ispat · 0-sorry · Lean 4 ✓",
      },
      {
        input: "Negatif olmayan her x ve y reel sayısı için 2 * √(x * y) ≤ x + y eşitsizliğini ifade et.",
        output: "theorem am_gm_karekok_iki (x y : ℝ) (hx : 0 ≤ x) (hy : 0 ≤ y) : 2 * Real.sqrt (x * y) ≤ x + y := by sorry",
        note: "ifade · tip-doğrulandı ✓",
      },
      {
        input: "Her reel x için x^2 + 1 > 0 olduğunu ispatla. (çıplak girdi)",
        output: "theorem kare_arti_bir_pozitif (x : ℝ) : 0 < x ^ 2 + 1 := by positivity",
        note: "çıplak · 793 ms · Lean 4 ✓",
      },
    ],
    repoUrl: "https://github.com/pandakingpunc/megazeka-lean",
    primaryLinks: [
      { label: "GitHub", href: "https://github.com/pandakingpunc/megazeka-lean" },
      { label: "Uygulama", href: "https://github.com/pandakingpunc/megazeka-lean-app" },
      { label: "LoRA", href: "https://huggingface.co/pandakingpunc/megazeka-lean-tr" },
      { label: "GGUF", href: "https://huggingface.co/pandakingpunc/megazeka-lean-tr-GGUF" },
      { label: "Veri", href: "https://huggingface.co/datasets/pandakingpunc/megazeka-lean-tr-pairs" },
    ],
    keywords: [
      "lean",
      "lean4",
      "mathlib",
      "mathlib4",
      "ispat",
      "kanıt",
      "autoformalization",
      "formal",
      "teorem",
      "beq",
      "sorry",
      "qwen3.5",
      "gguf",
      "app",
      "matematik",
    ],
  },
  {
    id: "svg",
    no: "12",
    tabLabel: "SVG",
    shortName: "SVG v1.2 beta",
    displayName: "Megazeka-SVG",
    task: "SVG çizme",
    taskLong: "Görselden ve yazıdan SVG çizme denemesi",
    base: "google/gemma-4-E4B-it + LoRA",
    baseShort: "Gemma-4-E4B · LoRA",
    version: "v1.2 (beta)",
    metricShort: "IoU 0,30 (hedef tutmadı)",
    highlight: "Hedefe ulaşılamadı: ön plan IoU 0,30 · XML/render %100",
    status: "beta-stopped",
    statusLabel: "Beta / Durduruldu",
    verifyNote:
      "Megazeka-SVG v1.2 (beta) | Hedefe ulaşılamadı: ön plan IoU 0,30 · SSIM 0,541 · XML %100 | Açık kaynak bırakıldı",
    proofLines: [
      { input: "hedef: kalp (128×128 <path>)", output: "v1.2: eğik oval — renk/konum var, biçim kaçıyor" },
      { input: "hedef: sağa ok", output: "v1.2: kaba üçgen" },
      { input: "hedef: beş köşeli yıldız", output: "v1.2: parçalanmış yıldız (ön plan IoU 0,30)" },
    ],
    repoUrl: "https://github.com/pandakingpunc/megazeka-svg",
    primaryLinks: [
      { label: "GitHub", href: "https://github.com/pandakingpunc/megazeka-svg" },
      { label: "LoRA", href: "https://huggingface.co/pandakingpunc/megazeka-svg" },
      { label: "GGUF + mmproj", href: "https://huggingface.co/pandakingpunc/megazeka-svg-GGUF" },
      { label: "Masaüstü uygulaması", href: "https://github.com/pandakingpunc/megazeka-svg-app" },
    ],
    keywords: ["svg", "gemma", "iou", "grpo", "vektör", "beta", "başarısız", "çizim"],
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

export type SearchEntry = {
  id: string;
  href: string;
  group: string;
  title: string;
  subtitle: string;
  keywords: string;
};

export const SEARCH_INDEX: SearchEntry[] = [
  {
    id: "genel-bakis",
    href: "#top",
    group: "Başlangıç",
    title: "Genel Bakış ve Kanıt Paneli",
    subtitle: "Türkçe için on iki küçük uzman model, canlı girdi/çıktı paneli",
    keywords: "genel bakış başlangıç kanıt paneli özet mega zeka",
  },
  {
    id: "aile-fihristi",
    href: "#aile",
    group: "Başlangıç",
    title: "Model Fihristi ve Performans Ölçümleri",
    subtitle: "On iki uzmanın taban model, sürüm ve skor karşılaştırması",
    keywords: "fihrist tablo skor karşılaştırma aile",
  },
  ...FAMILY.map((m) => ({
    id: m.id,
    href: `#${m.id}`,
    group: "Uzmanlar",
    title: `${m.no} · ${m.displayName} (${m.version})`,
    subtitle: `${m.taskLong} — ${m.metricShort}`,
    keywords: `${m.displayName} ${m.taskLong} ${m.base} ${m.version} ${m.keywords.join(" ")}`.toLowerCase(),
  })),
  {
    id: "asistan",
    href: "#asistan",
    group: "Uygulama",
    title: "Megazeka-Asistan (v0.1.0 · Windows)",
    subtitle: "Whisper → Megazeka-Sayı → Megazeka-Dikte → Gemma 4 yerel sesli zincir",
    keywords: "asistan mikrofon sesli whisper gemma openai api yerel windows",
  },
  {
    id: "yontem",
    href: "#yontem",
    group: "Yöntem",
    title: "Ölçüm ve Kanıt İlkeleri",
    subtitle: "Kod, değerlendirme kümeleri, ham çıktılar, tekrar komutu",
    keywords: "yöntem kanıt kod ham çıktı tekrar rtx 4060 l4 lisans",
  },
  {
    id: "limitler",
    href: "#limitler",
    group: "Yöntem",
    title: "Limitler & Başarısız Deneyler",
    subtitle: "Megazeka-SVG IoU 0,30 ve tüm uzmanların dürüst sınır notları",
    keywords: "limit sınır hata başarısız svg iou p=0,18 dürüst notlar",
  },
];
