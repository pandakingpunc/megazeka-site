import { useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { MODELS } from "../../data/models";
import { cn } from "../../utils/cn";
import { ChapterShell, MarginNote } from "../ChapterShell";
import { Reveal } from "../Reveal";

const SOLUTION_STEPS = [
  {
    phase: "Denklem",
    title: "Sorudan denklemi ayır",
    expr: "3(x + 53) = 4(x + 62)",
    note: "Girdi: “bunu çözer misin 3(x+53)=4(x+62)”",
  },
  {
    phase: "1. Adım",
    title: "Parantezleri aç (ara hesap görünür)",
    expr: "3x + 159 = 4x + 248",
    note: "3 × 53 = 159  ·  4 × 62 = 248",
  },
  {
    phase: "2. Adım",
    title: "Bilinmeyenleri bir tarafta, sabitleri diğer tarafta topla",
    expr: "3x − 4x = 248 − 159",
    note: "Her iki taraftan 4x ve 159 çıkarılır",
  },
  {
    phase: "3. Adım",
    title: "Sadeleştir ve x'i yalnız bırak",
    expr: "−x = 89   ⇒   x = −89",
    note: "248 − 159 = 89; iki taraf −1 ile çarpılır",
  },
  {
    phase: "Sağlama",
    title: "Bilinmeyeni özgün denklemde yerine koy",
    expr: "Sol: 3(−89 + 53) = 3(−36) = −108   ·   Sağ: 4(−89 + 62) = 4(−27) = −108",
    note: "−108 = −108  (eşitlik sağlanır)",
  },
  {
    phase: "Sonuç",
    title: "Nihai değer",
    expr: "x = −89",
    note: "Sabit sıra: denklem → numaralı adımlar → sağlama → sonuç",
  },
];

const BENCHMARKS = [
  { name: "Test A: 500 denklem", initial: "497/500", v1: "498/500", pct: 99.6 },
  { name: "Test A: sağlama hesabı doğru", initial: "%90,4", v1: "%97,3", pct: 97.3 },
  { name: "Test B: 600 denklem (yeni tipler, sözel)", initial: "—", v1: "600/600", pct: 100 },
  { name: "Elle yazılmış 24 dağılım dışı soru", initial: "22/24", v1: "24/24", pct: 100 },
];

export function DenklemPlate() {
  const model = MODELS[2];
  const [step, setStep] = useState(SOLUTION_STEPS.length);

  const revealNext = () => setStep((s) => Math.min(SOLUTION_STEPS.length, s + 1));
  const revealPrev = () => setStep((s) => Math.max(1, s - 1));

  return (
    <ChapterShell
      model={model}
      tone="paper"
      lead={
        <p>
          Bir bilinmeyenli, birinci dereceden denklemleri Türkçe ve adım adım çözer. Her çözüm aynı
          disiplinli sırayı izler:{" "}
          <span className="font-mono text-[0.8rem] text-ink">
            denklem → numaralı adımlar → sağlama → sonuç
          </span>
          . Ara hesaplar gizlenmez, satır satır yazılır.
        </p>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left: Ruled notebook sheet */}
        <Reveal className="lg:col-span-7">
          <div className="border border-ink bg-notebook relative overflow-hidden">
            {/* Vermilion notebook margin line */}
            <div
              className="hidden sm:block absolute top-0 bottom-0 left-24 w-px bg-vermilion/35 pointer-events-none"
              aria-hidden="true"
            />

            {/* Header bar */}
            <div className="bg-paper-warm/95 border-b border-ink px-5 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 relative z-10">
              <span className="font-mono text-[0.66rem] tracking-[0.1em] uppercase text-ink-muted">
                Şek. 3.1 · Defter Yaprağı — Çözüm Biçimi
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1 px-2 py-1 border border-rule font-mono text-[0.64rem] uppercase text-ink-muted hover:text-ink hover:border-ink transition-colors cursor-pointer"
                  title="Baştan adım adım ilerle"
                >
                  <RotateCcw className="w-3 h-3" />
                  Baştan
                </button>
                <button
                  type="button"
                  onClick={revealPrev}
                  disabled={step <= 1}
                  className="p-1 border border-rule text-ink hover:border-ink disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-not-allowed"
                  aria-label="Önceki adım"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <span className="font-mono text-[0.68rem] tabular-nums text-ink px-1.5">
                  {step}/{SOLUTION_STEPS.length}
                </span>
                <button
                  type="button"
                  onClick={revealNext}
                  disabled={step >= SOLUTION_STEPS.length}
                  className="p-1 border border-rule text-ink hover:border-ink disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-not-allowed"
                  aria-label="Sonraki adım"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                {step < SOLUTION_STEPS.length && (
                  <button
                    type="button"
                    onClick={() => setStep(SOLUTION_STEPS.length)}
                    className="px-2 py-1 bg-ink text-paper font-mono text-[0.64rem] uppercase hover:bg-vermilion transition-colors cursor-pointer"
                  >
                    Tümü
                  </button>
                )}
              </div>
            </div>

            {/* Prompt line */}
            <div className="px-5 sm:pl-28 sm:pr-6 py-4 border-b border-rule/80 bg-paper-warm/70 relative z-10">
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.1em] text-ink-faint block mb-1">
                Örnek soru
              </span>
              <code className="font-mono text-[0.95rem] sm:text-base text-ink">
                bunu çözer misin 3(x+53)=4(x+62)
              </code>
            </div>

            {/* Notebook lines */}
            <div className="divide-y divide-prussian/10 relative z-10">
              {SOLUTION_STEPS.map((s, idx) => {
                const visible = idx < step;
                const isFinal = s.phase === "Sonuç";
                const isCheck = s.phase === "Sağlama";
                return (
                  <div
                    key={s.phase}
                    className={cn(
                      "grid grid-cols-1 sm:grid-cols-[6rem_1fr] px-5 sm:px-0 py-3.5 transition-all duration-300",
                      visible ? "opacity-100" : "opacity-20 blur-[1px] select-none"
                    )}
                  >
                    <div className="sm:pr-4 sm:text-right font-mono text-[0.66rem] uppercase tracking-[0.06em] pt-1">
                      <span
                        className={cn(
                          isFinal
                            ? "text-vermilion font-semibold"
                            : isCheck
                            ? "text-prussian font-medium"
                            : "text-ink-muted"
                        )}
                      >
                        {s.phase}
                      </span>
                    </div>
                    <div className="sm:pl-4 sm:pr-6">
                      <div className="text-[0.78rem] text-ink-muted">{s.title}</div>
                      <div
                        className={cn(
                          "font-mono mt-0.5 tabular-nums",
                          isFinal
                            ? "text-xl sm:text-2xl text-ink font-semibold"
                            : isCheck
                            ? "text-[0.84rem] sm:text-[0.9rem] text-prussian"
                            : "text-[0.95rem] sm:text-[1.05rem] text-ink"
                        )}
                      >
                        {s.expr}
                      </div>
                      <div className="font-mono text-[0.66rem] text-ink-faint mt-0.5">{s.note}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="px-5 sm:px-6 py-2.5 bg-paper-warm/90 border-t border-rule font-mono text-[0.63rem] text-ink-faint relative z-10">
              * Örnek, modelin izlediği dört aşamalı çözüm sırasını göstermek üzere dizilmiştir.
            </div>
          </div>
        </Reveal>

        {/* Right: Benchmarks + training + warning */}
        <Reveal delay={100} className="lg:col-span-5 flex flex-col justify-between gap-8">
          <div>
            <h3 className="font-mono text-[0.68rem] tracking-[0.1em] uppercase text-ink-muted mb-3">
              Tablo 3.1 · Değerlendirme Sonuçları
            </h3>
            <div className="border-t-2 border-b border-ink">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-rule font-mono text-[0.65rem] uppercase tracking-[0.08em] text-ink-muted">
                    <th className="py-2.5 pr-2 font-medium">Küme</th>
                    <th className="py-2.5 px-2 text-right font-medium">İlk deneme</th>
                    <th className="py-2.5 pl-2 text-right font-medium text-ink normal-case">v1.0</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule text-[0.88rem]">
                  {BENCHMARKS.map((row) => (
                    <tr key={row.name}>
                      <td className="py-3 pr-2 text-ink-soft leading-snug">{row.name}</td>
                      <td className="py-3 px-2 text-right font-mono text-[0.8rem] text-ink-muted tabular-nums">
                        {row.initial}
                      </td>
                      <td className="py-3 pl-2 text-right font-mono text-[0.84rem] font-semibold text-prussian tabular-nums">
                        {row.v1}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Dramatic typographic pair */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="border border-rule bg-paper-deep/50 p-4">
                <div className="font-mono text-[0.62rem] uppercase tracking-[0.09em] text-ink-muted">
                  Test B (yeni + sözel)
                </div>
                <div className="font-display text-4xl text-ink mt-1 tabular-nums">600/600</div>
              </div>
              <div className="border border-rule bg-paper-deep/50 p-4">
                <div className="font-mono text-[0.62rem] uppercase tracking-[0.09em] text-ink-muted">
                  Dağılım dışı (elle)
                </div>
                <div className="font-display text-4xl text-ink mt-1 tabular-nums">24/24</div>
              </div>
            </div>

            <p className="text-[0.86rem] text-ink-soft mt-5 leading-relaxed">
              <strong className="font-medium text-ink">Eğitim:</strong>{" "}
              <span className="font-mono text-[0.78rem]">Qwen2.5-1.5B-Instruct</span> (4-bit,
              Unsloth) üzerinde LoRA; tek bir RTX 4060&rsquo;ta yaklaşık{" "}
              <span className="font-mono text-[0.78rem] text-ink">65 dakika</span>.
            </p>
          </div>

          <MarginNote label="Sınırlar — Sağlama Uyarısı">
            <strong className="font-medium text-ink">Sağlamaya körü körüne güvenmeyin.</strong>{" "}
            Model zor bir hesapta yanılınca da sağlamayı &ldquo;çözüm doğru&rdquo; diye
            bitirebiliyor. Sağlama hatalarının çoğu kesirli cevaplarda çıkıyor. Ayrıca eğitim verisi
            tek bir anlatım kalıbından üretildi.
          </MarginNote>
        </Reveal>
      </div>
    </ChapterShell>
  );
}
