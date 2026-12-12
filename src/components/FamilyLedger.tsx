import { useState } from "react";
import { ArrowDownRight } from "lucide-react";
import { MODELS, type ModelCategory } from "../data/models";
import { cn } from "../utils/cn";
import { Reveal } from "./Reveal";

type FilterKey = "tumu" | ModelCategory;

const FILTERS: { key: FilterKey; label: string; count: number }[] = [
  { key: "tumu", label: "Tümü", count: MODELS.length },
  { key: "dil", label: "Dil & Metin", count: MODELS.filter((m) => m.category === "dil").length },
  {
    key: "matematik",
    label: "Matematik",
    count: MODELS.filter((m) => m.category === "matematik").length,
  },
  {
    key: "gorsel",
    label: "Görsel / Deney",
    count: MODELS.filter((m) => m.category === "gorsel").length,
  },
];

export function FamilyLedger() {
  const [filter, setFilter] = useState<FilterKey>("tumu");

  const visible = filter === "tumu" ? MODELS : MODELS.filter((m) => m.category === filter);

  return (
    <section id="fihrist" className="py-20 sm:py-24 bg-paper-deep/55 border-b border-ink">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="font-mono text-[0.68rem] tracking-[0.12em] uppercase text-ink-muted mb-2">
                Tablo 0 · Fihrist &amp; Genel Döküm
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-light tracking-[-0.025em] text-ink">
                Bir bakışta <em className="italic">yedi model</em>
              </h2>
            </div>

            {/* Category filter tabs */}
            <div
              className="flex flex-wrap items-center gap-1.5 border-b border-rule pb-1"
              role="tablist"
              aria-label="Model kategorisi filtresi"
            >
              {FILTERS.map((f) => {
                const active = filter === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(f.key)}
                    className={cn(
                      "px-3 py-1.5 font-mono text-[0.7rem] tracking-[0.06em] uppercase transition-colors cursor-pointer",
                      active
                        ? "bg-ink text-paper"
                        : "text-ink-muted hover:text-ink hover:bg-paper"
                    )}
                  >
                    {f.label}{" "}
                    <span className={cn("tabular-nums", active ? "text-paper/70" : "text-ink-faint")}>
                      ({f.count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="rule-double">
            {/* Desktop table */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-ink font-mono text-[0.66rem] tracking-[0.1em] uppercase text-ink-muted">
                    <th className="py-3 pr-3 font-medium w-12">No.</th>
                    <th className="py-3 px-3 font-medium w-48">Model</th>
                    <th className="py-3 px-3 font-medium">Ne yapar</th>
                    <th className="py-3 px-3 font-medium w-60">Taban model &amp; adaptör</th>
                    <th className="py-3 px-3 font-medium w-28">Sürüm</th>
                    <th className="py-3 pl-3 font-medium w-72">Öne çıkan sonuç</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((m) => {
                    const isHalted = m.status === "beta-halted";
                    return (
                      <tr
                        key={m.id}
                        className="group border-b border-rule hover:bg-paper transition-colors relative"
                      >
                        <td className="py-4 pr-3 align-top font-mono text-[0.72rem] text-ink-muted tabular-nums relative">
                          <span className="absolute left-0 top-0 bottom-0 w-[2px] bg-vermilion scale-y-0 group-hover:scale-y-100 transition-transform origin-top" />
                          <span className="pl-2 inline-block">{m.index}</span>
                        </td>
                        <td className="py-4 px-3 align-top">
                          <a
                            href={`#${m.id}`}
                            className="inline-flex items-center gap-1.5 font-serif text-[1.15rem] font-medium text-ink group-hover:text-vermilion transition-colors"
                          >
                            <span>{m.name}</span>
                            <ArrowDownRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                          </a>
                          <div className="font-mono text-[0.64rem] uppercase tracking-[0.07em] text-ink-faint mt-0.5">
                            {m.categoryLabel}
                          </div>
                        </td>
                        <td className="py-4 px-3 align-top text-[0.9rem] leading-snug text-ink-soft">
                          {m.task}
                        </td>
                        <td className="py-4 px-3 align-top">
                          <div className="font-mono text-[0.76rem] text-ink">{m.baseModel}</div>
                          <div className="font-mono text-[0.68rem] text-ink-muted mt-0.5">
                            + {m.adapter}
                          </div>
                        </td>
                        <td className="py-4 px-3 align-top">
                          {isHalted ? (
                            <span className="ink-stamp text-vermilion">{m.version}</span>
                          ) : (
                            <span className="font-mono text-[0.78rem] text-ink tabular-nums">
                              {m.version}
                            </span>
                          )}
                        </td>
                        <td className="py-4 pl-3 align-top">
                          <div
                            className={cn(
                              "text-[0.86rem] leading-snug",
                              isHalted ? "text-vermilion" : "text-ink"
                            )}
                          >
                            {m.headlineMetric}
                          </div>
                          {/* Crisp Tufte hairline gauge */}
                          <div className="mt-2 flex items-center gap-2.5">
                            <div className="h-[3px] flex-1 bg-rule/80 relative overflow-hidden">
                              <div
                                className={cn(
                                  "h-full transition-all duration-500",
                                  isHalted ? "bg-vermilion" : "bg-prussian"
                                )}
                                style={{ width: `${Math.round(m.meterValue * 100)}%` }}
                              />
                            </div>
                            <span className="font-mono text-[0.64rem] text-ink-muted tabular-nums shrink-0">
                              {m.meterLabel}
                            </span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile / tablet stacked ledger */}
            <div className="lg:hidden divide-y divide-rule">
              {visible.map((m) => {
                const isHalted = m.status === "beta-halted";
                return (
                  <a
                    key={m.id}
                    href={`#${m.id}`}
                    className="block py-5 group hover:bg-paper/70 transition-colors"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-[0.7rem] text-ink-muted tabular-nums">
                          {m.index}
                        </span>
                        <h3 className="font-serif text-xl font-medium text-ink group-hover:text-vermilion transition-colors">
                          {m.name}
                        </h3>
                      </div>
                      {isHalted ? (
                        <span className="ink-stamp text-vermilion shrink-0">{m.version}</span>
                      ) : (
                        <span className="font-mono text-[0.74rem] text-ink-muted shrink-0">
                          {m.version}
                        </span>
                      )}
                    </div>
                    <p className="text-[0.9rem] text-ink-soft mt-1.5">{m.task}</p>
                    <p className="font-mono text-[0.72rem] text-ink-muted mt-1.5">
                      {m.baseModel} + {m.adapter}
                    </p>
                    <p
                      className={cn(
                        "text-[0.86rem] mt-2.5 font-medium",
                        isHalted ? "text-vermilion" : "text-ink"
                      )}
                    >
                      {m.headlineMetric}
                    </p>
                    <div className="mt-2 h-[3px] w-full bg-rule/80">
                      <div
                        className={cn("h-full", isHalted ? "bg-vermilion" : "bg-prussian")}
                        style={{ width: `${Math.round(m.meterValue * 100)}%` }}
                      />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Footnote linking to Megazeka-Asistan */}
          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-[0.72rem] text-ink-muted">
            <p>
              <span className="text-vermilion font-medium">EK ·</span>{" "}
              <a href="#megazeka-asistan" className="text-ink link-editorial font-medium">
                Megazeka-Asistan
              </a>{" "}
              masaüstü uygulaması <span className="text-ink-soft">Whisper → Sayı → Dikte → Gemma 4</span>{" "}
              akışını tek bir yerel zincirde birleştirir.
            </p>
            <span className="text-[0.65rem] text-ink-faint shrink-0">
              * Dikte çubuğu (1 − WER) ölçeğindedir; düşük WER daha iyidir.
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
