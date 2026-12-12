import { useState } from "react";
import { MODELS } from "../../data/models";
import { cn } from "../../utils/cn";
import { ChapterShell, MarginNote } from "../ChapterShell";
import { Reveal } from "../Reveal";

type ViewMode = "ham" | "tashih" | "temiz";

type Token =
  | { type: "keep"; text: string }
  | { type: "cut"; text: string }
  | { type: "replace"; from: string; to: string }
  | { type: "add"; text: string };

interface DictationSample {
  id: string;
  tag: string;
  raw: string;
  clean: string;
  note?: string;
  tokens: Token[];
}

const SAMPLES: DictationSample[] = [
  {
    id: "vazgecme",
    tag: "Kendini düzeltme / vazgeçme",
    raw: "raporu müdüre gönderdim bir de muhasebeye kopya atayım diyecektim ama boş ver onu sil",
    clean: "Raporu müdüre gönderdim.",
    tokens: [
      { type: "replace", from: "raporu", to: "Raporu" },
      { type: "keep", text: " müdüre gönderdim" },
      {
        type: "cut",
        text: " bir de muhasebeye kopya atayım diyecektim ama boş ver onu sil",
      },
      { type: "add", text: "." },
    ],
  },
  {
    id: "takilma",
    tag: "Takılma & tekrar temizliği",
    raw: "kul- kullanma kılavuzunu bul- bulamadım da internetten bak- bakacağım",
    clean: "Kullanma kılavuzunu bulamadım da internetten bakacağım.",
    tokens: [
      { type: "cut", text: "kul- " },
      { type: "replace", from: "kullanma", to: "Kullanma" },
      { type: "keep", text: " kılavuzunu " },
      { type: "cut", text: "bul- " },
      { type: "keep", text: "bulamadım da internetten " },
      { type: "cut", text: "bak- " },
      { type: "keep", text: "bakacağım" },
      { type: "add", text: "." },
    ],
  },
  {
    id: "not",
    tag: "Kullanıcı notu ile özel ad",
    raw: "kodları gitapa attım verçelde otomatik yayınlandı",
    clean: "Kodları GitHub'a attım, Vercel'de otomatik yayınlandı.",
    note: "not: Vercel, GitHub",
    tokens: [
      { type: "replace", from: "kodları", to: "Kodları" },
      { type: "keep", text: " " },
      { type: "replace", from: "gitapa", to: "GitHub'a" },
      { type: "keep", text: " attım" },
      { type: "add", text: "," },
      { type: "keep", text: " " },
      { type: "replace", from: "verçelde", to: "Vercel'de" },
      { type: "keep", text: " otomatik yayınlandı" },
      { type: "add", text: "." },
    ],
  },
];

const WER_POINTS = [
  { label: "v1.4 sentetik test", value: 0.011, display: "0,011", color: "bg-sage" },
  { label: "kor1 (kör)", value: 0.061, display: "0,061", color: "bg-prussian" },
  { label: "kor2 (kör)", value: 0.085, display: "0,085", color: "bg-prussian" },
  {
    label: "Yerel gerçek dikteler",
    range: [0.148, 0.168] as [number, number],
    display: "0,148–0,168",
    color: "bg-ink-soft",
  },
  { label: "kor2 kendini düzeltme", value: 0.187, display: "0,187", color: "bg-vermilion" },
];

export function DiktePlate() {
  const model = MODELS[4];
  const [sampleId, setSampleId] = useState(SAMPLES[0].id);
  const [view, setView] = useState<ViewMode>("tashih");

  const sample = SAMPLES.find((s) => s.id === sampleId) ?? SAMPLES[0];
  const maxWer = 0.22;

  return (
    <ChapterShell
      model={model}
      tone="paper"
      lead={
        <p>
          Whisper ve Windows dikte gibi araçların ürettiği ham metindeki dolgu sözlerini (
          <em>&ldquo;ıı&rdquo;, &ldquo;şey&rdquo;, &ldquo;yani&rdquo;</em>), takılmaları, tekrarları
          ve yarım kalan kelimeleri temizler. Konuşan <em>&ldquo;yok&rdquo;, &ldquo;pardon&rdquo;,
          &ldquo;boş ver onu sil&rdquo;</em> dediğinde son kararı bırakır; anlamı ve tonu koruyarak
          yazımı ve noktalamayı düzeltir.
        </p>
      }
    >
      {/* Interactive Tape-Cut Editor */}
      <Reveal>
        <div className="border border-ink bg-paper-warm">
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-3.5 border-b border-rule">
            <span className="font-mono text-[0.66rem] tracking-[0.1em] uppercase text-ink-muted">
              Şek. 5.1 · Ses Şeridi &amp; Makas — v1.4
            </span>
            <div className="inline-flex border border-ink">
              {(
                [
                  ["ham", "Ham dikte"],
                  ["tashih", "Tashih izi"],
                  ["temiz", "v1.4 çıktısı"],
                ] as [ViewMode, string][]
              ).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setView(k)}
                  className={cn(
                    "px-3 py-1 font-mono text-[0.65rem] tracking-[0.06em] uppercase transition-colors cursor-pointer",
                    view === k ? "bg-ink text-paper" : "text-ink-muted hover:text-ink"
                  )}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          {/* Sample tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 border-b border-rule divide-y sm:divide-y-0 sm:divide-x divide-rule">
            {SAMPLES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSampleId(s.id)}
                className={cn(
                  "px-5 py-3 text-left transition-colors cursor-pointer",
                  s.id === sample.id ? "bg-paper-deep text-ink" : "text-ink-muted hover:bg-paper"
                )}
              >
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.09em] text-ink-faint block">
                  Örnek 0{idx + 1}
                </span>
                <span className="font-serif text-[1rem]">{s.tag}</span>
              </button>
            ))}
          </div>

          {/* Main editorial display */}
          <div className="p-6 sm:p-10 lg:p-12 min-h-[210px] flex flex-col justify-between gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[0.64rem] uppercase tracking-[0.1em] text-ink-faint">
                {view === "ham"
                  ? "Söylenen (ham ASR)"
                  : view === "tashih"
                  ? "Kesilen ve düzeltilen parçalar"
                  : "Megazeka-Dikte v1.4 çıktısı"}
              </span>
              {sample.note && (
                <span className="inline-flex items-center gap-1.5 bg-prussian-soft text-prussian px-2.5 py-0.5 font-mono text-[0.68rem]">
                  {sample.note}
                </span>
              )}
            </div>

            <div className="font-serif text-[clamp(1.45rem,2.7vw,2.2rem)] leading-[1.42] text-ink max-w-[42ch]">
              {view === "ham" && <span className="text-ink-soft">{sample.raw}</span>}
              {view === "temiz" && <span>{sample.clean}</span>}
              {view === "tashih" && (
                <span>
                  {sample.tokens.map((tok, i) => {
                    if (tok.type === "keep") return <span key={i}>{tok.text}</span>;
                    if (tok.type === "cut") {
                      return (
                        <span key={i} className="tashih-strike opacity-75">
                          {tok.text}
                        </span>
                      );
                    }
                    if (tok.type === "add") {
                      return (
                        <span key={i} className="text-vermilion font-medium">
                          {tok.text}
                        </span>
                      );
                    }
                    return (
                      <span key={i} className="inline">
                        <span className="tashih-strike text-[0.82em] mr-1">{tok.from}</span>
                        <span className="text-prussian bg-prussian-soft/80 px-1">{tok.to}</span>
                      </span>
                    );
                  })}
                </span>
              )}
            </div>

            <div className="pt-3 border-t border-rule/80 flex flex-wrap items-center justify-between gap-3 font-mono text-[0.68rem] text-ink-muted">
              <span>
                Kullanıcı notu örneği:{" "}
                <em className="not-italic text-ink">&ldquo;Klod Kod dersem Claude Code&rdquo;</em>
              </span>
              <div className="flex items-center gap-4 text-[0.64rem]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-[1.5px] bg-vermilion inline-block" /> silinen
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-prussian-soft border border-prussian/40 inline-block" />{" "}
                  düzeltilen
                </span>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Bottom: WER Ruler + Limits */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-10">
        <Reveal className="lg:col-span-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <h3 className="font-mono text-[0.68rem] tracking-[0.1em] uppercase text-ink-muted">
              Şek. 5.2 · Kelime Hata Oranı (WER) Ölçeği
            </h3>
            <span className="font-mono text-[0.66rem] text-sage">← düşük olan daha iyi</span>
          </div>

          <div className="border-t-2 border-b border-ink py-5 space-y-4">
            {WER_POINTS.map((pt) => (
              <div key={pt.label} className="grid grid-cols-1 sm:grid-cols-[12.5rem_1fr_5.5rem] items-center gap-2 sm:gap-4">
                <div className="text-[0.86rem] text-ink-soft">{pt.label}</div>
                <div className="relative h-5 flex items-center">
                  {/* Scale baseline + ticks */}
                  <div className="w-full h-px bg-rule" />
                  {[0, 0.05, 0.1, 0.15, 0.2].map((tick) => (
                    <span
                      key={tick}
                      className="absolute top-1/2 -translate-y-1/2 w-px h-2 bg-rule"
                      style={{ left: `${(tick / maxWer) * 100}%` }}
                    />
                  ))}
                  {"range" in pt && pt.range ? (
                    <div
                      className={cn("absolute h-2.5", pt.color)}
                      style={{
                        left: `${(pt.range[0] / maxWer) * 100}%`,
                        width: `${((pt.range[1] - pt.range[0]) / maxWer) * 100}%`,
                      }}
                    />
                  ) : (
                    <>
                      <div
                        className={cn("absolute left-0 h-[3px] opacity-80", pt.color)}
                        style={{ width: `${((pt.value ?? 0) / maxWer) * 100}%` }}
                      />
                      <span
                        className={cn("absolute w-2.5 h-2.5 -translate-x-1/2 rounded-full", pt.color)}
                        style={{ left: `${((pt.value ?? 0) / maxWer) * 100}%` }}
                      />
                    </>
                  )}
                </div>
                <div className="sm:text-right font-mono text-[0.8rem] font-medium text-ink tabular-nums">
                  {pt.display}
                </div>
              </div>
            ))}

            {/* Axis labels */}
            <div className="hidden sm:grid grid-cols-[12.5rem_1fr_5.5rem] gap-4 pt-1">
              <div />
              <div className="relative h-4 font-mono text-[0.6rem] text-ink-faint tabular-nums">
                {[0, 0.05, 0.1, 0.15, 0.2].map((t) => (
                  <span
                    key={t}
                    className="absolute -translate-x-1/2"
                    style={{ left: `${(t / maxWer) * 100}%` }}
                  >
                    {t.toFixed(2).replace(".", ",")}
                  </span>
                ))}
              </div>
              <div />
            </div>
          </div>

          <p className="mt-3 font-mono text-[0.72rem] text-ink-muted">
            Yerel gerçek dikte kümelerinde kullanıcı notu terimlerinin büyük çoğunluğu doğru
            yazıldı (örneğin <span className="text-ink">27/28</span> ve{" "}
            <span className="text-ink">18/19</span>).
          </p>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-5 flex flex-col justify-between gap-6">
          <MarginNote label="Sınırlar">
            Birkaç kez karar değiştirilen cümlelerde vazgeçilen parçalar bazen çıktıda kalıyor.
            Aynı sözle başlayan iki not birlikte verilince model bazen kısa olanı uyguluyor.{" "}
            <strong className="font-medium text-ink">Yaklaşık 150 kelimeden uzun</strong> dikteleri
            parçalara bölün.
          </MarginNote>

          <div className="border border-rule bg-paper-deep/50 p-5 text-[0.86rem] leading-relaxed text-ink-soft">
            <div className="font-mono text-[0.64rem] uppercase tracking-[0.1em] text-ink-muted mb-2">
              Eğitim &amp; Dağıtım
            </div>
            <p>
              <span className="font-mono text-[0.78rem] text-ink">Qwen3.5-4B + QLoRA</span> (r=16,
              alfa=32), 14.632 sentetik örnek üzerinde Colab L4&rsquo;te{" "}
              <span className="font-mono text-[0.78rem] text-ink">1.830 adım · 2 sa 22 dk</span>.
              LoRA adaptörü, GGUF ağırlıkları ve bağımsız bir{" "}
              <strong className="font-medium text-ink">Windows uygulaması</strong> mevcut.
            </p>
          </div>
        </Reveal>
      </div>
    </ChapterShell>
  );
}
