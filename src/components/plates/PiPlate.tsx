import { useState } from "react";
import { MODELS } from "../../data/models";
import { cn } from "../../utils/cn";
import { ChapterShell, MarginNote } from "../ChapterShell";
import { Reveal } from "../Reveal";

type PiCaseKey = "alan3" | "alanPi" | "dilim" | "halka";

interface PiCase {
  key: PiCaseKey;
  short: string;
  question: string;
  answer: string;
  piRule: string;
  formula: string;
  symbolic: boolean;
}

const PI_CASES: PiCase[] = [
  {
    key: "alan3",
    short: "Daire alanı (π = 3)",
    question: "Yarıçapı 7 cm olan dairenin alanı kaç cm²'dir? (π = 3)",
    answer: "147 cm²",
    piRule: "π = 3 verildi → yalnızca 3 kullanılır",
    formula: "A = π · r² = 3 · 7² = 3 · 49 = 147",
    symbolic: false,
  },
  {
    key: "alanPi",
    short: "Daire alanı (π cinsinden)",
    question: "r = 6 cm olan dairenin alanı?",
    answer: "36π cm²",
    piRule: "π verilmedi → sonuç π cinsinden bırakılır",
    formula: "A = π · r² = π · 6² = 36π",
    symbolic: true,
  },
  {
    key: "dilim",
    short: "120° dilim çevresi",
    question: "Yarıçapı 9 cm ve merkez açısı 120° olan dilimin çevresi? (π cinsinden)",
    answer: "6π + 18 cm",
    piRule: "π cinsinden istendi → sembolik bırakılır",
    formula: "Ç = 2π·9·(120/360) + 2·9 = 6π + 18",
    symbolic: true,
  },
  {
    key: "halka",
    short: "Havuz etrafı yol",
    question: "Yarıçapı 12 m havuzun etrafına 2 m yol; yolun alanı? (π = 3)",
    answer: "156 m²",
    piRule: "π = 3 verildi → R = 14 m, r = 12 m",
    formula: "A = 3 · (14² − 12²) = 3 · (196 − 144) = 156",
    symbolic: false,
  },
];

function CompassDrawing({ active }: { active: PiCaseKey }) {
  const cx = 180;
  const cy = 150;

  return (
    <svg
      viewBox="0 0 360 300"
      className="w-full h-auto max-h-[320px]"
      role="img"
      aria-label="Seçili çember ve daire probleminin pergel çizimi"
    >
      <defs>
        <pattern
          id="hatch-prussian"
          width="8"
          height="8"
          patternTransform="rotate(45 0 0)"
          patternUnits="userSpaceOnUse"
        >
          <line x1="0" y1="0" x2="0" y2="8" stroke="#1E3A5F" strokeWidth="1" strokeOpacity="0.42" />
        </pattern>
        <pattern
          id="hatch-vermilion"
          width="7"
          height="7"
          patternTransform="rotate(-45 0 0)"
          patternUnits="userSpaceOnUse"
        >
          <line x1="0" y1="0" x2="0" y2="7" stroke="#B83227" strokeWidth="1" strokeOpacity="0.45" />
        </pattern>
      </defs>

      {/* Subtle drafting crosshair */}
      <line x1="20" y1={cy} x2="340" y2={cy} stroke="#1E3A5F" strokeOpacity="0.18" strokeWidth="0.7" strokeDasharray="3 4" />
      <line x1={cx} y1="16" x2={cx} y2="284" stroke="#1E3A5F" strokeOpacity="0.18" strokeWidth="0.7" strokeDasharray="3 4" />

      {active === "alan3" && (
        <g>
          <circle cx={cx} cy={cy} r="96" fill="url(#hatch-prussian)" stroke="#1E3A5F" strokeWidth="1.5" />
          <line x1={cx} y1={cy} x2={cx + 96} y2={cy} stroke="#B83227" strokeWidth="1.6" />
          <circle cx={cx} cy={cy} r="3" fill="#B83227" />
          <circle cx={cx + 96} cy={cy} r="2.5" fill="#B83227" />
          <rect x={cx + 22} y={cy - 22} width="54" height="17" fill="#F9F5EE" />
          <text x={cx + 49} y={cy - 10} textAnchor="middle" className="font-mono" fontSize="10.5" fill="#B83227">
            r = 7 cm
          </text>
          <text x={cx} y={cy + 122} textAnchor="middle" className="font-mono" fontSize="9.5" fill="#1E3A5F">
            π = 3  →  A = 147 cm²
          </text>
        </g>
      )}

      {active === "alanPi" && (
        <g>
          <circle cx={cx} cy={cy} r="84" fill="#D7E0EA" fillOpacity="0.5" stroke="#1E3A5F" strokeWidth="1.5" />
          <circle cx={cx} cy={cy} r="102" fill="none" stroke="#1E3A5F" strokeOpacity="0.25" strokeWidth="0.8" strokeDasharray="2 4" />
          <line x1={cx} y1={cy} x2={cx + 84} y2={cy} stroke="#191815" strokeWidth="1.4" />
          <circle cx={cx} cy={cy} r="3" fill="#191815" />
          <text x={cx + 42} y={cy - 10} textAnchor="middle" className="font-mono" fontSize="10.5" fill="#191815">
            r = 6 cm
          </text>
          <text
            x={cx - 18}
            y={cy + 16}
            textAnchor="middle"
            className="font-serif italic"
            fontSize="48"
            fill="#1E3A5F"
            fillOpacity="0.32"
          >
            π
          </text>
          <text x={cx} y={cy + 126} textAnchor="middle" className="font-mono" fontSize="9.5" fill="#B83227">
            π korunur  →  A = 36π cm²
          </text>
        </g>
      )}

      {active === "dilim" && (() => {
        const r = 100;
        const startRad = (-150 * Math.PI) / 180;
        const endRad = (-30 * Math.PI) / 180;
        const x1 = cx + r * Math.cos(startRad);
        const y1 = cy + 24 + r * Math.sin(startRad);
        const x2 = cx + r * Math.cos(endRad);
        const y2 = cy + 24 + r * Math.sin(endRad);
        const cyS = cy + 24;
        const ar = 30;
        const ax1 = cx + ar * Math.cos(startRad);
        const ay1 = cyS + ar * Math.sin(startRad);
        const ax2 = cx + ar * Math.cos(endRad);
        const ay2 = cyS + ar * Math.sin(endRad);
        return (
          <g>
            <circle cx={cx} cy={cyS} r={r} fill="none" stroke="#CFC6B4" strokeWidth="0.9" strokeDasharray="3 4" />
            <path
              d={`M ${cx} ${cyS} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`}
              fill="url(#hatch-prussian)"
              stroke="#1E3A5F"
              strokeWidth="1.6"
            />
            {/* Highlight arc in vermilion */}
            <path
              d={`M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`}
              fill="none"
              stroke="#B83227"
              strokeWidth="2.4"
            />
            {/* Angle arc */}
            <path
              d={`M ${ax1} ${ay1} A ${ar} ${ar} 0 0 1 ${ax2} ${ay2}`}
              fill="none"
              stroke="#191815"
              strokeWidth="1"
            />
            <circle cx={cx} cy={cyS} r="3" fill="#191815" />
            <text x={cx} y={cyS - 38} textAnchor="middle" className="font-mono" fontSize="10" fill="#191815">
              120°
            </text>
            <text x={cx} y={cyS - r - 10} textAnchor="middle" className="font-mono" fontSize="10" fill="#B83227">
              yay = 6π cm
            </text>
            <text x={cx - 62} y={cyS - 12} textAnchor="end" className="font-mono" fontSize="9.5" fill="#1E3A5F">
              r = 9
            </text>
            <text x={cx + 62} y={cyS - 12} textAnchor="start" className="font-mono" fontSize="9.5" fill="#1E3A5F">
              r = 9
            </text>
          </g>
        );
      })()}

      {active === "halka" && (
        <g>
          {/* Outer annulus (R=14 -> 105px, r=12 -> 90px) */}
          <circle cx={cx} cy={cy} r="105" fill="url(#hatch-vermilion)" stroke="#B83227" strokeWidth="1.4" />
          <circle cx={cx} cy={cy} r="90" fill="#D7E0EA" fillOpacity="0.65" stroke="#1E3A5F" strokeWidth="1.3" />
          {/* Inner radius */}
          <line x1={cx} y1={cy} x2={cx - 90} y2={cy} stroke="#1E3A5F" strokeWidth="1.3" />
          <text x={cx - 45} y={cy - 8} textAnchor="middle" className="font-mono" fontSize="9.5" fill="#1E3A5F">
            r = 12 m
          </text>
          {/* Outer radius */}
          <line x1={cx} y1={cy} x2={cx + 105} y2={cy} stroke="#B83227" strokeWidth="1.3" />
          <text x={cx + 50} y={cy - 8} textAnchor="middle" className="font-mono" fontSize="9.5" fill="#B83227">
            R = 14 m
          </text>
          {/* 2m path callout */}
          <line x1={cx + 90} y1={cy + 14} x2={cx + 105} y2={cy + 14} stroke="#191815" strokeWidth="1.2" />
          <text x={cx + 98} y={cy + 29} textAnchor="middle" className="font-mono" fontSize="8.5" fill="#191815">
            2 m yol
          </text>
          <text x={cx} y={cy + 36} textAnchor="middle" className="font-serif italic" fontSize="14" fill="#1E3A5F">
            havuz
          </text>
          <circle cx={cx} cy={cy} r="2.8" fill="#191815" />
        </g>
      )}
    </svg>
  );
}

export function PiPlate() {
  const model = MODELS[5];
  const [activeKey, setActiveKey] = useState<PiCaseKey>("dilim");
  const current = PI_CASES.find((c) => c.key === activeKey) ?? PI_CASES[0];

  return (
    <ChapterShell
      model={model}
      tone="tinted"
      lead={
        <p>
          Soruda verilenleri, isteneni ve formülü ayırır; ara işlemleri tek satırlık eşitliklerle
          yazar ve <span className="font-mono text-[0.84rem] text-ink">Cevap:</span> satırıyla
          bitirir. Temel kuralı katıdır: soru <span className="font-serif italic">π</span> için bir
          değer veriyorsa (<span className="font-mono text-[0.8rem]">3, 3,14, 22/7</span>) yalnızca
          onu kullanır; verilmemişse sonucu{" "}
          <span className="font-mono text-[0.8rem] text-ink">π</span> cinsinden bırakır.
        </p>
      }
    >
      {/* Compass & Straightedge Interactive Drafting Plate */}
      <Reveal>
        <div className="border border-ink bg-paper-warm grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Drafting canvas */}
          <div className="lg:col-span-6 bg-drafting border-b lg:border-b-0 lg:border-r border-ink p-5 sm:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between font-mono text-[0.65rem] tracking-[0.1em] uppercase text-prussian/80 mb-3">
              <span>Şek. 6.1 · Pergel &amp; Cetvel Levhası</span>
              <span>
                <span className="normal-case">π</span> {current.symbolic ? "SEMBOLİK" : "= 3"}
              </span>
            </div>
            <div className="my-auto flex items-center justify-center py-2">
              <CompassDrawing active={current.key} />
            </div>
            <div className="pt-3 border-t border-prussian/20 font-mono text-[0.68rem] text-ink-soft flex flex-wrap justify-between gap-2">
              <span>{current.formula}</span>
            </div>
          </div>

          {/* Right: Selector + Answer readout */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="divide-y divide-rule border-b border-rule">
              {PI_CASES.map((c, idx) => {
                const isActive = c.key === current.key;
                return (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => setActiveKey(c.key)}
                    className={cn(
                      "w-full text-left px-5 sm:px-7 py-4 transition-colors cursor-pointer flex items-baseline justify-between gap-4",
                      isActive ? "bg-paper-deep text-ink" : "hover:bg-paper text-ink-soft"
                    )}
                  >
                    <div>
                      <div className="font-mono text-[0.62rem] tracking-[0.06em] text-ink-faint">
                        0{idx + 1} · {c.short}
                      </div>
                      <div className="font-serif text-[1.02rem] leading-snug mt-0.5">
                        {c.question}
                      </div>
                    </div>
                    <span
                      className={cn(
                        "font-mono text-[0.8rem] shrink-0 tabular-nums",
                        isActive ? "text-prussian font-semibold" : "text-ink-muted"
                      )}
                    >
                      {c.answer}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="p-6 sm:p-7 mt-auto bg-paper flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="font-mono text-[0.64rem] uppercase tracking-[0.1em] text-ink-muted">
                  <span className="normal-case">π</span> Kuralı
                </div>
                <div className="text-[0.9rem] text-ink-soft mt-1">{current.piRule}</div>
              </div>
              <div className="sm:text-right">
                <div className="font-mono text-[0.62rem] uppercase tracking-[0.1em] text-ink-faint">
                  Cevap:
                </div>
                <div className="font-display text-3xl sm:text-4xl text-prussian tabular-nums">
                  {current.answer}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Bottom: Dramatic Base vs v1.0 + Scope */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-10">
        <Reveal className="lg:col-span-7 space-y-6">
          <div>
            <h3 className="font-mono text-[0.68rem] tracking-[0.1em] uppercase text-ink-muted mb-3">
              Tablo 6.1 · Kör &amp; Sentetik Ölçümler
            </h3>
            <div className="border-t-2 border-b border-ink">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-rule font-mono text-[0.65rem] uppercase tracking-[0.08em] text-ink-muted">
                    <th className="py-2.5 pr-3 font-medium">Küme</th>
                    <th className="py-2.5 px-3 text-right font-medium">Taban (katı)</th>
                    <th className="py-2.5 pl-3 text-right font-medium text-ink normal-case">v1.0</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule text-[0.9rem]">
                  <tr>
                    <td className="py-3 pr-3 text-ink">
                      Kör <span className="font-mono text-[0.8rem]">gercek1</span>, 120 elle
                      yazılmış soru
                    </td>
                    <td className="py-3 px-3 text-right font-mono text-[0.82rem] text-ink-muted tabular-nums">
                      1/120
                    </td>
                    <td className="py-3 pl-3 text-right font-mono text-[0.88rem] font-semibold text-prussian tabular-nums">
                      118/120
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-3 text-ink-soft">
                      Kör, eğitimle ortak işlem yapısı olmayan 56 soru
                    </td>
                    <td className="py-3 px-3 text-right font-mono text-[0.82rem] text-ink-muted">
                      —
                    </td>
                    <td className="py-3 pl-3 text-right font-mono text-[0.88rem] font-semibold text-prussian tabular-nums">
                      56/56
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-3 text-ink-soft">Sentetik test, 1.000</td>
                    <td className="py-3 px-3 text-right font-mono text-[0.82rem] text-ink-muted">
                      —
                    </td>
                    <td className="py-3 pl-3 text-right font-mono text-[0.88rem] font-semibold text-prussian tabular-nums">
                      995/1000
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Two crisp highlights: 0 violations & 368/368 */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="border border-rule bg-paper p-4">
              <div className="font-mono text-[0.62rem] uppercase tracking-[0.09em] text-ink-faint">
                <span className="normal-case">π</span> kuralı ihlali
              </div>
              <div className="font-display text-4xl text-sage mt-1 tabular-nums">0</div>
              <div className="font-mono text-[0.64rem] text-ink-muted">tüm kümelerde</div>
            </div>
            <div className="border border-rule bg-paper p-4">
              <div className="font-mono text-[0.62rem] uppercase tracking-[0.09em] text-ink-faint">
                Ara eşitlik (kör)
              </div>
              <div className="font-display text-4xl text-ink mt-1 tabular-nums">368/368</div>
              <div className="font-mono text-[0.64rem] text-ink-muted">denetlenen hepsi doğru</div>
            </div>
            <div className="col-span-2 sm:col-span-1 border border-rule bg-paper p-4">
              <div className="font-mono text-[0.62rem] uppercase tracking-[0.09em] text-ink-faint">
                Soru türü
              </div>
              <div className="font-display text-4xl text-ink mt-1 tabular-nums">17</div>
              <div className="font-mono text-[0.64rem] text-ink-muted">kapsanan kategori</div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-5 flex flex-col justify-between gap-6">
          <MarginNote label="Dürüst Yorum — 1/120 Ne Demek?" variant="prussian">
            Taban model matematiğin çoğunu zaten biliyor (esnek okumayla kör testte{" "}
            <strong className="font-medium text-ink">en az 86/120</strong>). v1.0&rsquo;ın asıl
            kazancı sıfırdan matematik öğretmek değil;{" "}
            <strong className="font-medium text-ink">biçim, π kuralına uyum ve tutarlılık</strong>.
          </MarginNote>

          <MarginNote label="Kapsam & Kapsam Dışı" variant="ink">
            <strong className="font-medium text-ink">17 soru türü:</strong> çap/yarıçap, çevre,
            alan, ters sorular, dilim, yay, halka, yarım/çeyrek daire, sözel
            tekerlek/pizza/çit/saat problemleri.
            <br />
            <span className="text-ink-muted">
              Kapsam dışı: taralı alan, birim çevirme ve akrep soruları.
            </span>
          </MarginNote>
        </Reveal>
      </div>
    </ChapterShell>
  );
}
