import { ArrowUp, ArrowUpRight } from "lucide-react";
import { ASSISTANT, AUTHOR, MODELS } from "../data/models";
import { cn } from "../utils/cn";
import { Reveal } from "./Reveal";

const TIMED_MODELS = MODELS.filter((m) => typeof m.trainingMinutes === "number").sort(
  (a, b) => (a.trainingMinutes ?? 0) - (b.trainingMinutes ?? 0)
);

const MAX_MINUTES = 240;

export function Colophon() {
  return (
    <footer id="kunye" className="bg-paper pt-20 sm:pt-28 pb-14">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Training duration & ethos spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-ink">
          <Reveal className="lg:col-span-5">
            <div className="font-mono text-[0.68rem] tracking-[0.12em] uppercase text-ink-muted mb-3">
              Yöntem &amp; Ölçek
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-light tracking-[-0.025em] text-ink leading-[1.04]">
              Küçük, dürüst ve <em className="italic">tekrarlanabilir.</em>
            </h2>
            <p className="text-[0.95rem] leading-[1.7] text-ink-soft mt-5 max-w-[44ch]">
              Bu ailedeki her model tek bir tüketici ekran kartında ya da kısa bir Colab Pro L4
              oturumunda eğitildi. Amaç her şeyi biraz yapan dev bir sistem değil; Türkçede tek bir
              işi ölçülebilir biçimde iyi yapan — ve yanıldığında bunu gizlemeyen — açık araçlar
              üretmektir.
            </p>
            <p className="font-mono text-[0.72rem] text-ink-muted mt-4 leading-relaxed">
              Her depoda: eğitim kodu · değerlendirme kümeleri · kaydedilmiş ham çıktılar · ölçümü
              tekrarlama komutları.
            </p>
          </Reveal>

          {/* Exact reported training durations */}
          <Reveal delay={100} className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <h3 className="font-mono text-[0.68rem] tracking-[0.1em] uppercase text-ink-muted">
                Şek. 8.1 · Raporlanan Eğitim Süreleri
              </h3>
              <div className="flex items-center gap-4 font-mono text-[0.64rem] text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-ink inline-block" /> RTX 4060 (8 GB)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-prussian inline-block" /> Colab L4
                </span>
              </div>
            </div>

            <div className="border-t-2 border-b border-ink py-5 space-y-3.5">
              {TIMED_MODELS.map((m) => {
                const mins = m.trainingMinutes ?? 0;
                const isLocal = m.hardware?.includes("4060");
                return (
                  <div
                    key={m.id}
                    className="grid grid-cols-1 sm:grid-cols-[11rem_1fr_6rem] items-center gap-1.5 sm:gap-4"
                  >
                    <a
                      href={`#${m.id}`}
                      className="font-serif text-[1.02rem] text-ink hover:text-vermilion transition-colors"
                    >
                      {m.name}
                    </a>
                    <div className="relative h-4 flex items-center">
                      <div className="w-full h-px bg-rule" />
                      <div
                        className={cn("absolute left-0 h-2.5", isLocal ? "bg-ink" : "bg-prussian")}
                        style={{ width: `${(mins / MAX_MINUTES) * 100}%` }}
                      />
                    </div>
                    <div className="sm:text-right font-mono text-[0.74rem] text-ink tabular-nums">
                      {m.trainingDuration}
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="mt-2.5 font-mono text-[0.65rem] text-ink-faint">
              Not: Yalnızca dakika/saat cinsinden açıkça raporlanan eğitimler çizilmiştir. Megazeka
              v4 (7.000 adım, 70.831 çift) ve Megazeka-SVG v1.2 (SFT + GRPO) yukarıdaki süre
              eksenine dahil edilmemiştir.
            </p>
          </Reveal>
        </div>

        {/* Full repository index + author colophon */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-14 border-b border-rule">
          <div className="md:col-span-4 space-y-3">
            <div className="font-mono text-[0.65rem] tracking-[0.12em] uppercase text-ink-muted">
              Künye
            </div>
            <div className="font-display text-3xl text-ink">{AUTHOR.name}</div>
            <div className="font-mono text-[0.78rem] text-ink-soft">@{AUTHOR.handle}</div>
            <div className="pt-2 space-y-1.5 font-mono text-[0.74rem]">
              <div>
                <span className="text-ink-faint mr-2">ORCID</span>
                <a
                  href={AUTHOR.orcidUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-ink link-editorial tabular-nums"
                >
                  {AUTHOR.orcid}
                </a>
              </div>
              <div className="flex items-center gap-4 pt-1">
                <a
                  href={AUTHOR.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-ink link-editorial"
                >
                  GitHub <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href={AUTHOR.hfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-ink link-editorial"
                >
                  Hugging Face <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-8">
            <div className="font-mono text-[0.65rem] tracking-[0.12em] uppercase text-ink-muted mb-4">
              Hızlı Dizin · Tüm Levhalar &amp; Depolar
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
              {MODELS.map((m) => (
                <div
                  key={m.id}
                  className="flex items-baseline justify-between gap-3 border-b border-rule/70 pb-2"
                >
                  <a
                    href={`#${m.id}`}
                    className="flex items-baseline gap-2 group min-w-0"
                  >
                    <span className="font-mono text-[0.65rem] text-ink-faint tabular-nums">
                      {m.index}
                    </span>
                    <span className="font-serif text-[1.02rem] text-ink group-hover:text-vermilion transition-colors truncate">
                      {m.name}
                    </span>
                  </a>
                  <div className="flex items-center gap-2.5 shrink-0 font-mono text-[0.66rem]">
                    {m.links.slice(0, 2).map((l) => (
                      <a
                        key={l.url}
                        href={l.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-ink-muted hover:text-vermilion transition-colors"
                      >
                        {l.label.replace(" (HF)", "")}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-3 border-b border-rule/70 pb-2">
                <a href="#megazeka-asistan" className="flex items-baseline gap-2 group">
                  <span className="font-mono text-[0.65rem] text-vermilion">EK</span>
                  <span className="font-serif text-[1.02rem] text-ink group-hover:text-vermilion transition-colors">
                    {ASSISTANT.name}
                  </span>
                </a>
                <a
                  href={ASSISTANT.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-[0.66rem] text-ink-muted hover:text-vermilion transition-colors"
                >
                  GitHub ({ASSISTANT.version})
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom fine-print folio line */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-[0.66rem] text-ink-muted">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>Mega Zeka · Türkçe küçük modeller ailesi</span>
            <span className="text-rule">·</span>
            <span>Dizgi: Newsreader, IBM Plex Sans &amp; IBM Plex Mono</span>
          </div>
          <a
            href="#kapak"
            className="inline-flex items-center gap-1.5 text-ink hover:text-vermilion transition-colors uppercase tracking-[0.08em]"
          >
            <span>Başa dön</span>
            <ArrowUp className="w-3 h-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
