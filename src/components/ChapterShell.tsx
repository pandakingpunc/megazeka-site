import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ModelEntry } from "../data/models";
import { cn } from "../utils/cn";
import { Reveal } from "./Reveal";

interface ChapterShellProps {
  model: ModelEntry;
  lead: ReactNode;
  children: ReactNode;
  tone?: "paper" | "tinted" | "archive";
  extraBadge?: ReactNode;
}

export function ChapterShell({
  model,
  lead,
  children,
  tone = "paper",
  extraBadge,
}: ChapterShellProps) {
  const isHalted = model.status === "beta-halted";

  return (
    <article
      id={model.id}
      className={cn(
        "border-b border-ink py-20 sm:py-28 relative",
        tone === "paper" && "bg-paper",
        tone === "tinted" && "bg-paper-deep/45",
        tone === "archive" && "bg-paper-muted/45"
      )}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Folio top bar */}
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-rule font-mono text-[0.68rem] tracking-[0.11em] uppercase text-ink-muted">
            <div className="flex items-center gap-3">
              <span className={cn("font-semibold", isHalted ? "text-vermilion" : "text-ink")}>
                Levha {model.index} / 07
              </span>
              <span className="text-rule">—</span>
              <span>{model.categoryLabel}</span>
            </div>
            <div className="flex items-center gap-3 normal-case tracking-[0.03em]">
              <span>{model.baseModel}</span>
              <span className="text-rule">·</span>
              <span className={cn(isHalted ? "text-vermilion font-medium" : "text-ink")}>
                {model.version}
              </span>
            </div>
          </div>

          {/* Chapter heading grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 pt-8 pb-10 border-b border-rule items-end">
            <div className="lg:col-span-7">
              <div className="flex items-start gap-4 sm:gap-6">
                <span
                  className={cn(
                    "font-display italic text-[3.5rem] sm:text-[5rem] leading-[0.82] font-light select-none shrink-0",
                    isHalted ? "text-vermilion/55" : "text-ink-faint/70"
                  )}
                  aria-hidden="true"
                >
                  {model.roman}
                </span>
                <div>
                  <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.9rem)] leading-[0.98] tracking-[-0.028em] font-normal text-ink">
                    {model.name}
                  </h2>
                  <p className="font-editorial italic text-xl sm:text-2xl text-ink-soft mt-2 font-light">
                    {model.subtitle}
                  </p>
                  {extraBadge && <div className="mt-3">{extraBadge}</div>}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 text-[0.96rem] leading-[1.68] text-ink-soft">
              {lead}
            </div>
          </div>

          {/* Compact technical specification ribbon */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-3 py-4 border-b border-rule font-mono text-[0.72rem]">
            <div>
              <span className="block text-[0.62rem] tracking-[0.09em] uppercase text-ink-faint">
                Taban &amp; Adaptör
              </span>
              <span className="text-ink">
                {model.baseModel.replace("google/", "").replace("unsloth/", "")} + {model.adapter}
              </span>
            </div>
            <div>
              <span className="block text-[0.62rem] tracking-[0.09em] uppercase text-ink-faint">
                Veri / Adım
              </span>
              <span className="text-ink">{model.datasetSize ?? "Depoda belgeli"}</span>
            </div>
            <div>
              <span className="block text-[0.62rem] tracking-[0.09em] uppercase text-ink-faint">
                Donanım &amp; Süre
              </span>
              <span className="text-ink">
                {model.hardware && model.trainingDuration
                  ? `${model.hardware} · ${model.trainingDuration}`
                  : model.hardware ?? "Yerel / Colab"}
              </span>
            </div>
            <div>
              <span className="block text-[0.62rem] tracking-[0.09em] uppercase text-ink-faint">
                Öne çıkan ölçüm
              </span>
              <span className={cn("font-medium", isHalted ? "text-vermilion" : "text-prussian")}>
                {model.headlineShort}
              </span>
            </div>
          </div>
        </Reveal>

        {/* Bespoke chapter body */}
        <div className="mt-10 sm:mt-12">{children}</div>

        {/* Links & license colophon strip */}
        <Reveal delay={100}>
          <div className="mt-12 pt-5 border-t border-ink flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="font-mono text-[0.64rem] tracking-[0.11em] uppercase text-ink-muted">
                Kaynaklar
              </span>
              {model.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  title={link.note}
                  className="inline-flex items-center gap-1 font-mono text-[0.76rem] text-ink link-editorial py-0.5"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted" />
                </a>
              ))}
            </div>
            <div className="font-mono text-[0.68rem] text-ink-muted">
              <span className="uppercase tracking-[0.08em] text-ink-faint mr-1.5">Lisans:</span>
              {model.license}
            </div>
          </div>
        </Reveal>
      </div>
    </article>
  );
}

interface MarginNoteProps {
  label?: string;
  children: ReactNode;
  variant?: "vermilion" | "prussian" | "ink";
  className?: string;
}

export function MarginNote({
  label = "Sınırlar",
  children,
  variant = "vermilion",
  className,
}: MarginNoteProps) {
  return (
    <aside
      className={cn(
        "border-l-2 pl-4 py-1 text-[0.88rem] leading-[1.62]",
        variant === "vermilion" && "border-vermilion text-ink-soft",
        variant === "prussian" && "border-prussian text-ink-soft",
        variant === "ink" && "border-ink text-ink-soft",
        className
      )}
    >
      <div
        className={cn(
          "font-mono text-[0.65rem] tracking-[0.12em] uppercase mb-1.5 font-medium",
          variant === "vermilion" && "text-vermilion",
          variant === "prussian" && "text-prussian",
          variant === "ink" && "text-ink"
        )}
      >
        § {label}
      </div>
      <div>{children}</div>
    </aside>
  );
}
