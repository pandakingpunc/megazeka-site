import { useState } from "react";
import { MODELS } from "../../data/models";
import { cn } from "../../utils/cn";
import { ChapterShell, MarginNote } from "../ChapterShell";
import { Reveal } from "../Reveal";

type FractionKey = "toplam" | "cikarma" | "karsilastir" | "bilesik" | "tanimsiz";

interface FractionCase {
  key: FractionKey;
  label: string;
  question: string;
  result: string;
  caption: string;
  steps: string;
}

const CASES: FractionCase[] = [
  {
    key: "toplam",
    label: "3/4 + 1/2",
    question: "3/4 + 1/2",
    result: "5/4",
    caption: "Ortak payda 4: 3/4 + 2/4 = 5/4 (1 tam + 1/4)",
    steps: "3/4 + 2/4 = 5/4",
  },
  {
    key: "cikarma",
    label: "11/28 − (−5/42)",
    question: "11/28 - (-5/42) =",
    result: "43/84",
    caption: "EKOK(28, 42) = 84 · 33/84 + 10/84 = 43/84",
    steps: "33/84 + 10/84 = 43/84",
  },
  {
    key: "karsilastir",
    label: "16/36 ? 22/51",
    question: "16/36 ? 22/51",
    result: ">",
    caption: "16/36 = 0,4444…  ·  22/51 = 0,4314…  (fark ≈ 0,013)",
    steps: "16/36 > 22/51",
  },
  {
    key: "bilesik",
    label: "6 tam 5/18",
    question: "6 tam 5/18'i bileşik kesre nasıl çeviririm?",
    result: "113/18",
    caption: "6 × 18 + 5 = 108 + 5 = 113  →  113/18",
    steps: "(6 × 18 + 5) / 18 = 113/18",
  },
  {
    key: "tanimsiz",
    label: "Sıfıra bölme",
    question: "Yirmi dokuzda on biri, on beşte sıfıra böldüğümde sonuç ne olur?",
    result: "tanımsız",
    caption: "(11/29) ÷ (0/15) = (11/29) ÷ 0 — sıfıra bölme tanımsızdır",
    steps: "0/15 = 0  ⇒  tanımsız",
  },
];

function FractionDiagram({ active }: { active: FractionKey }) {
  if (active === "toplam") {
    // 5/4 shown as two unit bars of 4 quarters each
    return (
      <svg viewBox="0 0 420 112" className="w-full h-auto" role="img" aria-label="3/4 + 1/2 = 5/4 orantı çizimi">
        <text x="0" y="14" className="font-mono" fontSize="9" fill="#6E685D">
          3/4 (çivit) + 2/4 (sülüğen) = 5/4
        </text>
        {/* Unit 1 */}
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={`u1-${i}`}
            x={i * 48}
            y="26"
            width="46"
            height="34"
            fill={i < 3 ? "#1E3A5F" : "#B83227"}
            fillOpacity={i < 3 ? 0.85 : 0.8}
            stroke="#191815"
            strokeWidth="0.9"
          />
        ))}
        {/* Unit 2 */}
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={`u2-${i}`}
            x={216 + i * 48}
            y="26"
            width="46"
            height="34"
            fill={i === 0 ? "#B83227" : "none"}
            fillOpacity={i === 0 ? 0.8 : 0}
            stroke={i === 0 ? "#191815" : "#CFC6B4"}
            strokeWidth="0.9"
            strokeDasharray={i === 0 ? undefined : "3 3"}
          />
        ))}
        {/* Brackets */}
        <line x1="0" y1="72" x2="190" y2="72" stroke="#191815" strokeWidth="0.8" />
        <text x="95" y="88" textAnchor="middle" className="font-mono" fontSize="9.5" fill="#433F37">
          1 tam (4/4)
        </text>
        <line x1="216" y1="72" x2="262" y2="72" stroke="#B83227" strokeWidth="0.8" />
        <text x="239" y="88" textAnchor="middle" className="font-mono" fontSize="9.5" fill="#B83227">
          +1/4
        </text>
      </svg>
    );
  }

  if (active === "cikarma") {
    const w = 400;
    const p1 = (33 / 84) * w;
    const p2 = (10 / 84) * w;
    return (
      <svg viewBox="0 0 420 112" className="w-full h-auto" role="img" aria-label="33/84 + 10/84 = 43/84">
        <text x="0" y="14" className="font-mono" fontSize="9" fill="#6E685D">
          1 tam = 84 eşit parça
        </text>
        <rect x="0" y="28" width={w} height="32" fill="#ECE5D8" stroke="#191815" strokeWidth="0.9" />
        <rect x="0" y="28" width={p1} height="32" fill="#1E3A5F" fillOpacity="0.85" />
        <rect x={p1} y="28" width={p2} height="32" fill="#B83227" fillOpacity="0.82" />
        <line x1={w / 2} y1="22" x2={w / 2} y2="66" stroke="#191815" strokeWidth="0.7" strokeDasharray="2 3" />
        <text x={w / 2} y="79" textAnchor="middle" className="font-mono" fontSize="8.5" fill="#6E685D">
          1/2 (42/84)
        </text>
        <text x={p1 / 2} y="48" textAnchor="middle" className="font-mono" fontSize="10" fill="#F4EFE6">
          33/84
        </text>
        <text x={p1 + p2 / 2} y="48" textAnchor="middle" className="font-mono" fontSize="8.5" fill="#F4EFE6">
          +10
        </text>
        <text x="0" y="99" className="font-mono" fontSize="9" fill="#191815">
          43/84 — yarımdan yalnızca 1/84 büyük
        </text>
      </svg>
    );
  }

  if (active === "karsilastir") {
    const w = 400;
    const a = (16 / 36) * w; // 0.4444
    const b = (22 / 51) * w; // 0.4314
    return (
      <svg viewBox="0 0 420 118" className="w-full h-auto" role="img" aria-label="16/36 büyüktür 22/51">
        <text x="0" y="13" className="font-mono" fontSize="9" fill="#6E685D">
          0 → 1 ölçeğinde gerçek oran (ince fark vurgulu)
        </text>
        {/* Row A */}
        <rect x="0" y="24" width={w} height="22" fill="#ECE5D8" stroke="#CFC6B4" strokeWidth="0.8" />
        <rect x="0" y="24" width={a} height="22" fill="#1E3A5F" />
        <text x={a + 8} y="39" className="font-mono" fontSize="9.5" fill="#1E3A5F">
          16/36 = 0,4444…
        </text>
        {/* Row B */}
        <rect x="0" y="56" width={w} height="22" fill="#ECE5D8" stroke="#CFC6B4" strokeWidth="0.8" />
        <rect x="0" y="56" width={b} height="22" fill="#6E685D" />
        <text x={b + 8} y="71" className="font-mono" fontSize="9.5" fill="#433F37">
          22/51 = 0,4314…
        </text>
        {/* Difference guide */}
        <line x1={b} y1="20" x2={b} y2="92" stroke="#B83227" strokeWidth="0.8" strokeDasharray="2 2" />
        <line x1={a} y1="20" x2={a} y2="92" stroke="#B83227" strokeWidth="0.8" strokeDasharray="2 2" />
        <text x={(a + b) / 2} y="106" textAnchor="middle" className="font-mono" fontSize="9" fill="#B83227">
          Δ ≈ +0,0131 (16/36 &gt; 22/51)
        </text>
      </svg>
    );
  }

  if (active === "bilesik") {
    return (
      <svg viewBox="0 0 420 108" className="w-full h-auto" role="img" aria-label="6 tam 5/18 = 113/18">
        <text x="0" y="14" className="font-mono" fontSize="9" fill="#6E685D">
          6 tam birim (6 × 18 = 108) + 5/18
        </text>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <rect
              x={i * 58}
              y="28"
              width="52"
              height="34"
              fill="#1E3A5F"
              fillOpacity="0.85"
              stroke="#191815"
              strokeWidth="0.8"
            />
            <text
              x={i * 58 + 26}
              y="49"
              textAnchor="middle"
              className="font-mono"
              fontSize="9"
              fill="#F4EFE6"
            >
              18/18
            </text>
          </g>
        ))}
        <rect x={6 * 58} y="28" width="52" height="34" fill="#ECE5D8" stroke="#CFC6B4" strokeWidth="0.8" />
        <rect
          x={6 * 58}
          y="28"
          width={(5 / 18) * 52}
          height="34"
          fill="#B83227"
          stroke="#191815"
          strokeWidth="0.8"
        />
        <text x={6 * 58 + 26} y="79" textAnchor="middle" className="font-mono" fontSize="9" fill="#B83227">
          5/18
        </text>
        <text x="171" y="79" textAnchor="middle" className="font-mono" fontSize="9" fill="#433F37">
          108/18
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 108" className="w-full h-auto" role="img" aria-label="Sıfıra bölme tanımsız">
      <line x1="0" y1="54" x2="180" y2="54" stroke="#191815" strokeWidth="1.2" />
      <line x1="240" y1="54" x2="420" y2="54" stroke="#191815" strokeWidth="1.2" />
      <circle cx="210" cy="54" r="24" fill="#EBD4CF" stroke="#B83227" strokeWidth="1.2" />
      <line x1="193" y1="71" x2="227" y2="37" stroke="#B83227" strokeWidth="1.5" />
      <text x="90" y="42" textAnchor="middle" className="font-mono" fontSize="11" fill="#191815">
        11 / 29
      </text>
      <text x="330" y="42" textAnchor="middle" className="font-mono" fontSize="11" fill="#B83227">
        ÷ 0 / 15
      </text>
      <text x="210" y="96" textAnchor="middle" className="font-mono" fontSize="9.5" fill="#B83227">
        PAYDA SIFIR — TANIMSIZ
      </text>
    </svg>
  );
}

export function KesirPlate() {
  const model = MODELS[3];
  const [activeKey, setActiveKey] = useState<FractionKey>("toplam");
  const current = CASES.find((c) => c.key === activeKey) ?? CASES[0];

  return (
    <ChapterShell
      model={model}
      tone="tinted"
      lead={
        <p>
          Modele <span className="font-mono text-[0.84rem] text-ink">3/4+1/2</span> yazdığınızda
          ortak paydayı Türkçe anlatır, ara işlemleri gösterir ve{" "}
          <span className="font-mono text-[0.84rem] text-ink">Sonuç: 5/4</span> satırıyla bitirir.{" "}
          <em>&ldquo;Beşte üç kilo yoğurdun yarısı kaç kilo?&rdquo;</em> gibi sözel problemlerde
          önce sözcükleri kesre, sonra soruyu işleme çevirir.
        </p>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left: Interactive Proportion Ruler */}
        <Reveal className="lg:col-span-7">
          <div className="border border-ink bg-paper-warm p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3 mb-5">
              <span className="font-mono text-[0.66rem] tracking-[0.1em] uppercase text-ink-muted">
                Şek. 4.1 · Orantı Cetveli — Örnek Sorular
              </span>
              <span className="font-mono text-[0.64rem] text-ink-faint">v1.0 çıktıları</span>
            </div>

            {/* Selector tabs */}
            <div className="flex flex-wrap gap-1.5 mb-7">
              {CASES.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => setActiveKey(c.key)}
                  className={cn(
                    "px-2.5 py-1.5 border font-mono text-[0.7rem] transition-colors cursor-pointer",
                    c.key === activeKey
                      ? "border-ink bg-ink text-paper"
                      : "border-rule text-ink-soft hover:border-ink"
                  )}
                >
                  {c.label}
                </button>
              ))}
            </div>

            {/* Question & Result display */}
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-4 items-end border-b border-rule pb-6 mb-6">
              <div>
                <div className="font-mono text-[0.62rem] uppercase tracking-[0.1em] text-ink-faint mb-1.5">
                  Soru
                </div>
                <p className="font-serif text-xl sm:text-2xl text-ink leading-snug">
                  {current.question}
                </p>
              </div>
              <div className="sm:text-right sm:border-l sm:border-rule sm:pl-6">
                <div className="font-mono text-[0.62rem] uppercase tracking-[0.1em] text-ink-faint mb-1">
                  Son değer
                </div>
                <div
                  className={cn(
                    "font-mono text-2xl sm:text-3xl font-semibold tabular-nums",
                    current.key === "tanimsiz" ? "text-vermilion" : "text-prussian"
                  )}
                >
                  {current.result}
                </div>
              </div>
            </div>

            {/* Exact geometric SVG strip */}
            <div className="py-2">
              <FractionDiagram active={current.key} />
            </div>

            <div className="mt-4 pt-3 border-t border-rule font-mono text-[0.7rem] text-ink-muted flex flex-wrap justify-between gap-2">
              <span>{current.caption}</span>
              <span className="text-ink">{current.steps}</span>
            </div>
          </div>

          {/* Language adherence leap */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border border-rule bg-paper p-5">
            <div>
              <div className="font-mono text-[0.62rem] uppercase tracking-[0.08em] text-ink-faint">
                Türkçe açıklama (talimatsız)
              </div>
              <div className="font-display text-3xl text-ink mt-1 tabular-nums">48/48</div>
              <div className="font-mono text-[0.66rem] text-ink-muted mt-0.5">
                Önceki deney: 2/24 ve 0/24
              </div>
            </div>
            <div className="sm:border-l sm:border-rule sm:pl-4">
              <div className="font-mono text-[0.62rem] uppercase tracking-[0.08em] text-ink-faint">
                Sadeleştirme / çıkarma / tanımsız
              </div>
              <div className="font-display text-3xl text-prussian mt-1 tabular-nums">10/10</div>
              <div className="font-mono text-[0.66rem] text-ink-muted mt-0.5">
                Her üç grupta tam skor
              </div>
            </div>
            <div className="sm:border-l sm:border-rule sm:pl-4">
              <div className="font-mono text-[0.62rem] uppercase tracking-[0.08em] text-ink-faint">
                Sözel kalan miktar
              </div>
              <div className="font-display text-3xl text-ink mt-1 tabular-nums">6/10</div>
              <div className="font-mono text-[0.66rem] text-ink-muted mt-0.5">
                Eski 600 sentetik: %96
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right: 120-cell blind exam waffle + honest warning */}
        <Reveal delay={100} className="lg:col-span-5 flex flex-col justify-between gap-7">
          <div className="border border-rule bg-paper p-6">
            <div className="flex items-baseline justify-between gap-2 mb-3">
              <h3 className="font-mono text-[0.68rem] tracking-[0.1em] uppercase text-ink-muted">
                Şek. 4.2 · 120 Soruluk Kör Sınav
              </h3>
              <span className="font-mono text-[0.76rem] font-semibold text-prussian tabular-nums">
                103/120 (%85,8)
              </span>
            </div>

            {/* 15 × 8 = 120 exact grid */}
            <svg
              viewBox="0 0 300 160"
              className="w-full h-auto"
              role="img"
              aria-label="120 soruluk kör sınavda 103 doğru son değer, 17 yanlış"
            >
              {Array.from({ length: 120 }, (_, i) => {
                const col = i % 15;
                const row = Math.floor(i / 15);
                const ok = i < 103;
                return (
                  <rect
                    key={i}
                    x={col * 20 + 1.5}
                    y={row * 20 + 1.5}
                    width="17"
                    height="17"
                    fill={ok ? "#1E3A5F" : "#F4EFE6"}
                    fillOpacity={ok ? 0.88 : 1}
                    stroke={ok ? "#1E3A5F" : "#B83227"}
                    strokeWidth="0.9"
                  />
                );
              })}
            </svg>

            <div className="mt-3 flex items-center justify-between font-mono text-[0.66rem] text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-prussian inline-block" /> 103 doğru son değer
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 border border-vermilion bg-paper inline-block" /> 17
                yanlış
              </span>
            </div>

            {/* Separate meter for intermediate equality errors (never fabricating overlap) */}
            <div className="mt-5 pt-4 border-t border-rule">
              <div className="flex items-baseline justify-between font-mono text-[0.66rem] text-ink-muted mb-1.5">
                <span>≥1 yanlış ara eşitlik içeren yanıt</span>
                <span className="text-vermilion font-medium tabular-nums">20 / 120</span>
              </div>
              <div className="h-2.5 w-full bg-paper-muted border border-rule">
                <div className="h-full bg-vermilion" style={{ width: `${(20 / 120) * 100}%` }} />
              </div>
            </div>
          </div>

          <MarginNote label="Dikkat — Ara Satırlar">
            Kör sınavdaki <strong className="font-medium text-ink">120 yanıtın 20&rsquo;sinde</strong>{" "}
            en az bir yanlış ara eşitlik var. Çözümü öğrencilere veya okuyucuya örnek olarak
            gösterecekseniz ara satırları mutlaka kontrol edin.
          </MarginNote>

          <p className="font-mono text-[0.72rem] text-ink-muted leading-relaxed">
            Eğitim: Qwen2.5-1.5B-Instruct (4-bit) + QLoRA (r=16, alfa=32) · 18.000 örnek × 2 geçiş
            · RTX 4060&rsquo;ta ~1 sa 45 dk.
          </p>
        </Reveal>
      </div>
    </ChapterShell>
  );
}
