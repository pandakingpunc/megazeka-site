import { useState } from "react";
import { MODELS } from "../../data/models";
import { cn } from "../../utils/cn";
import { ChapterShell, MarginNote } from "../ChapterShell";
import { Reveal } from "../Reveal";

type SpecimenMode = "dogru" | "sinir";

const CORRECT_EXAMPLES = [
  {
    raw: "gidicem",
    fixed: "gideceğim",
    note: "Konuşma diline kaymış gelecek zaman eki",
  },
  {
    raw: "yanlız",
    fixed: "yalnız",
    note: "Ünsüz göçüşmesi (yalın → yalnız)",
  },
  {
    raw: "Ankaraya",
    fixed: "Ankara'ya",
    note: "Özel ada gelen ekte kesme işareti",
  },
];

const LIMIT_EXAMPLES = [
  {
    raw: "asensörü",
    fixed: "sensörü",
    note: "Sözlük katmanı bazen yanlış adayı seçiyor",
    tag: "YANLIŞ ADAY",
  },
  {
    raw: "dikdörgen",
    fixed: "dikdörgen",
    note: "İki düzenleme uzaklığındaki hatalar kaçabiliyor",
    tag: "KAÇABİLİYOR",
  },
  {
    raw: "Netflix",
    fixed: "Netfliz",
    note: "Marka adlarını Türkçe kalıba bükebiliyor",
    tag: "MARKA BOZULMASI",
  },
];

const BENCHMARKS = [
  {
    name: "Donmuş test tam eşleşme",
    n: "1.128",
    v32: "%78,1",
    v4: "%79,3",
    v4d: "%81,6",
    pct: { v32: 78.1, v4: 79.3, v4d: 81.6 },
  },
  {
    name: "Donmuş test düzenleme F1",
    n: "1.128",
    v32: "0,909",
    v4: "0,907",
    v4d: "0,913",
    pct: { v32: 90.9, v4: 90.7, v4d: 91.3 },
  },
  {
    name: "challenge3",
    n: "84",
    v32: "59",
    v4: "73",
    v4d: "74",
    pct: { v32: (59 / 84) * 100, v4: (73 / 84) * 100, v4d: (74 / 84) * 100 },
  },
  {
    name: "challenge4",
    n: "90",
    v32: "30",
    v4: "62",
    v4d: "75",
    pct: { v32: (30 / 90) * 100, v4: (62 / 90) * 100, v4d: (75 / 90) * 100 },
  },
  {
    name: "challenge5",
    n: "70",
    v32: "—",
    v4: "44",
    v4d: "59",
    pct: { v32: null, v4: (44 / 70) * 100, v4d: (59 / 70) * 100 },
  },
];

export function SpellfixPlate() {
  const model = MODELS[0];
  const [mode, setMode] = useState<SpecimenMode>("dogru");
  const [selectedIdx, setSelectedIdx] = useState(0);

  const list = mode === "dogru" ? CORRECT_EXAMPLES : LIMIT_EXAMPLES;
  const current = list[selectedIdx] ?? list[0];

  return (
    <ChapterShell
      model={model}
      tone="paper"
      lead={
        <p>
          Türkçe metinlerdeki yazım yanlışlarını ve konuşma diline kaymış yazımları düzeltir. Bayt
          düzeyinde çalışan <span className="font-mono text-[0.84rem] text-ink">ByT5</span> ile
          Türkçe eklerdeki hataları yakalar. Çevrimdışı çalışan bir{" "}
          <span className="text-ink">Tkinter masaüstü arayüzüyle</span> gelir. Eğitim amaçlı küçük
          bir deneydir; kusursuz bir yazım denetleyicisi değildir.
        </p>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left: Proofreader's Desk Specimen */}
        <Reveal className="lg:col-span-5 flex flex-col justify-between gap-8">
          <div className="border border-ink bg-paper-warm p-6 sm:p-8 relative">
            <div className="flex items-center justify-between gap-3 border-b border-rule pb-3 mb-6">
              <span className="font-mono text-[0.66rem] tracking-[0.1em] uppercase text-ink-muted">
                Şek. 1.1 · Tashih Masası
              </span>
              <div className="inline-flex border border-rule">
                <button
                  type="button"
                  onClick={() => {
                    setMode("dogru");
                    setSelectedIdx(0);
                  }}
                  className={cn(
                    "px-2.5 py-1 font-mono text-[0.64rem] tracking-[0.06em] uppercase transition-colors cursor-pointer",
                    mode === "dogru" ? "bg-ink text-paper" : "text-ink-muted hover:text-ink"
                  )}
                >
                  Düzeltmeler
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode("sinir");
                    setSelectedIdx(0);
                  }}
                  className={cn(
                    "px-2.5 py-1 font-mono text-[0.64rem] tracking-[0.06em] uppercase transition-colors cursor-pointer",
                    mode === "sinir" ? "bg-vermilion text-paper" : "text-ink-muted hover:text-ink"
                  )}
                >
                  Sınır örnekleri
                </button>
              </div>
            </div>

            {/* Large editorial specimen display */}
            <div className="py-6 sm:py-9 flex flex-col items-center text-center min-h-[200px] justify-center">
              <div className="font-serif text-[clamp(2rem,4vw,2.9rem)] leading-none text-ink-muted">
                <span className={cn(current.raw !== current.fixed && "tashih-strike")}>
                  &ldquo;{current.raw}&rdquo;
                </span>
              </div>

              {/* Curved proofreader arrow */}
              <svg
                viewBox="0 0 120 40"
                className="w-24 h-8 my-2 text-vermilion"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M60 4 C60 20, 60 22, 60 34"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
                <path d="M54 27 L60 35 L66 27" stroke="currentColor" strokeWidth="1.25" />
              </svg>

              <div
                className={cn(
                  "font-serif italic text-[clamp(2.2rem,4.4vw,3.3rem)] leading-none",
                  mode === "dogru" ? "text-ink" : "text-vermilion"
                )}
              >
                &ldquo;{current.fixed}&rdquo;
              </div>

              <div className="mt-5 flex flex-col items-center gap-1.5">
                {"tag" in current && (
                  <span className="ink-stamp text-vermilion">{current.tag as string}</span>
                )}
                <p className="font-mono text-[0.7rem] text-ink-muted max-w-[32ch]">
                  {current.note}
                </p>
              </div>
            </div>

            {/* Example selector chips */}
            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-rule">
              {list.map((item, idx) => (
                <button
                  key={item.raw}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={cn(
                    "py-2 px-2 border font-mono text-[0.72rem] transition-colors cursor-pointer truncate",
                    idx === selectedIdx
                      ? mode === "dogru"
                        ? "border-ink bg-paper text-ink font-medium"
                        : "border-vermilion bg-vermilion-soft/50 text-vermilion font-medium"
                      : "border-rule text-ink-muted hover:border-ink-muted hover:text-ink"
                  )}
                >
                  {item.raw}
                </button>
              ))}
            </div>
          </div>

          {/* LoRA parameter proportion strip */}
          <div className="border-t border-b border-rule py-4">
            <div className="flex items-baseline justify-between font-mono text-[0.68rem] uppercase tracking-[0.08em] text-ink-muted mb-2">
              <span>
                <span className="normal-case">v4</span> · Eğitilen parametre oranı (
                <span className="normal-case">LoRA r=16</span>)
              </span>
              <span className="text-vermilion font-medium tabular-nums">%1,82</span>
            </div>
            <div className="h-3 w-full bg-paper-muted border border-rule relative overflow-hidden">
              <div
                className="h-full bg-vermilion"
                style={{ width: `${(10764288 / 592417536) * 100}%`, minWidth: "4px" }}
              />
            </div>
            <div className="mt-2 flex flex-wrap justify-between gap-2 font-mono text-[0.7rem] text-ink-soft tabular-nums">
              <span>
                Eğitilen: <strong className="text-ink font-medium">10.764.288</strong>
              </span>
              <span>
                Toplam: <strong className="text-ink font-medium">592.417.536</strong>
              </span>
            </div>
            <p className="text-[0.8rem] text-ink-muted mt-2">
              v4 ile taban model <span className="font-mono text-[0.74rem]">byt5-small</span>
              &rsquo;dan <span className="font-mono text-[0.74rem]">byt5-base</span>&rsquo;e
              büyütüldü. Eğitim 7.000 adım, 70.831 çift üzerinde yapıldı. İsteğe bağlı{" "}
              <span className="font-mono text-[0.74rem] text-ink">--dictionary</span> sözlük katmanı
              model dışında çalışır.
            </p>
          </div>
        </Reveal>

        {/* Right: Benchmark table + Tufte dumbbell plot + margin note */}
        <Reveal delay={100} className="lg:col-span-7 flex flex-col justify-between gap-8">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
              <h3 className="font-mono text-[0.68rem] tracking-[0.1em] uppercase text-ink-muted">
                Tablo 1.1 · Sürüm Karşılaştırması
              </h3>
              <div className="flex items-center gap-4 font-mono text-[0.66rem] text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-ink-faint" /> v3.2
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-prussian" /> v4
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-vermilion" /> v4 + sözlük
                </span>
              </div>
            </div>

            <div className="border-t-2 border-b border-ink overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-rule font-mono text-[0.66rem] uppercase tracking-[0.08em] text-ink-muted">
                    <th className="py-2.5 pr-3 font-medium">Küme</th>
                    <th className="py-2.5 px-2 text-right font-medium normal-case">v3.2</th>
                    <th className="py-2.5 px-2 text-right font-medium normal-case">v4</th>
                    <th className="py-2.5 px-2 text-right font-medium text-ink normal-case">v4 + sözlük</th>
                    <th className="py-2.5 pl-4 font-medium hidden sm:table-cell w-44">
                      İlerleme (0–100%)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule text-[0.9rem]">
                  {BENCHMARKS.map((row) => (
                    <tr key={row.name}>
                      <td className="py-3 pr-3 text-ink">
                        {row.name}{" "}
                        <span className="font-mono text-[0.7rem] text-ink-faint tabular-nums">
                          ({row.n})
                        </span>
                      </td>
                      <td className="py-3 px-2 text-right font-mono text-[0.82rem] text-ink-muted tabular-nums">
                        {row.v32}
                      </td>
                      <td className="py-3 px-2 text-right font-mono text-[0.82rem] text-prussian tabular-nums">
                        {row.v4}
                      </td>
                      <td className="py-3 px-2 text-right font-mono text-[0.84rem] font-semibold text-ink tabular-nums">
                        {row.v4d}
                      </td>
                      <td className="py-3 pl-4 hidden sm:table-cell align-middle">
                        <div className="relative h-4 flex items-center">
                          <div className="w-full h-px bg-rule" />
                          {/* Connecting segment */}
                          {row.pct.v32 !== null && (
                            <div
                              className="absolute h-[2px] bg-ink/25"
                              style={{
                                left: `${Math.min(row.pct.v32, row.pct.v4d)}%`,
                                width: `${Math.abs(row.pct.v4d - row.pct.v32)}%`,
                              }}
                            />
                          )}
                          {row.pct.v32 === null && (
                            <div
                              className="absolute h-[2px] bg-ink/25"
                              style={{
                                left: `${row.pct.v4}%`,
                                width: `${row.pct.v4d - row.pct.v4}%`,
                              }}
                            />
                          )}
                          {row.pct.v32 !== null && (
                            <span
                              className="absolute w-2 h-2 rounded-full bg-ink-faint -translate-x-1/2"
                              style={{ left: `${row.pct.v32}%` }}
                              title={`v3.2: ${row.v32}`}
                            />
                          )}
                          <span
                            className="absolute w-2 h-2 rounded-full bg-prussian -translate-x-1/2"
                            style={{ left: `${row.pct.v4}%` }}
                            title={`v4: ${row.v4}`}
                          />
                          <span
                            className="absolute w-2.5 h-2.5 rounded-full bg-vermilion -translate-x-1/2 ring-2 ring-paper"
                            style={{ left: `${row.pct.v4d}%` }}
                            title={`v4 + sözlük: ${row.v4d}`}
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Statistical significance callout */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-paper-deep/60 border border-rule p-4">
              <div>
                <div className="font-mono text-[0.65rem] uppercase tracking-[0.09em] text-ink-muted">
                  Donmuş test: v3.2 → v4
                </div>
                <div className="font-serif text-2xl text-ink mt-0.5 tabular-nums">
                  p = 0,18{" "}
                  <span className="font-mono text-[0.68rem] uppercase text-ink-muted">
                    gürültü sınırında
                  </span>
                </div>
              </div>
              <div className="sm:border-l sm:border-rule sm:pl-4">
                <div className="font-mono text-[0.65rem] uppercase tracking-[0.09em] text-ink-muted">
                  Sözlük katmanının katkısı
                </div>
                <div className="font-serif text-2xl text-prussian mt-0.5 tabular-nums">
                  p = 0,0001{" "}
                  <span className="font-mono text-[0.68rem] uppercase text-prussian">
                    anlamlı
                  </span>
                </div>
              </div>
            </div>
          </div>

          <MarginNote label="Sınırlar & Sürüm Notu">
            Sözlük katmanı bazen yanlış adayı seçiyor (
            <span className="font-mono text-[0.8rem] text-ink">asensörü → sensörü</span>). İki
            düzenleme uzaklığındaki hatalar kaçabiliyor (
            <span className="font-mono text-[0.8rem] text-ink">dikdörgen</span>). Marka adlarını
            bozabiliyor (<span className="font-mono text-[0.8rem] text-ink">Netflix → Netfliz</span>
            ). Eski ağırlıklar Hugging Face&rsquo;te{" "}
            <span className="font-mono text-[0.78rem] text-ink">
              revision=&quot;v3.2&quot; … &quot;v1&quot;
            </span>{" "}
            etiketleriyle korunuyor.
          </MarginNote>
        </Reveal>
      </div>
    </ChapterShell>
  );
}
