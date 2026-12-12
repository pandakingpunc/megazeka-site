import { useEffect, useState } from "react";
import { ArrowUpRight, Mic, Pause, Play, Volume2 } from "lucide-react";
import { ASSISTANT } from "../data/models";
import { cn } from "../utils/cn";
import { Reveal } from "./Reveal";

interface Stage {
  id: string;
  index: string;
  label: string;
  role: string;
  isFamily?: boolean;
  previewLabel: string;
  preview: string;
}

const STAGES: Stage[] = [
  {
    id: "mikrofon",
    index: "01",
    label: "mikrofon",
    role: "Yerel ses girişi",
    previewLabel: "Ham ses dalgası (cihaz içinde)",
    preview: "“ıı yarın saat on dört otuzda toplantım var bir de şey… boş ver onu sil, bana kısa bir gündem hazırla”",
  },
  {
    id: "whisper",
    index: "02",
    label: "Whisper",
    role: "Sesten metne (ASR)",
    previewLabel: "Ham Türkçe transkript",
    preview: "ıı yarın saat on dört otuzda toplantım var bir de şey boş ver onu sil bana kısa bir gündem hazırla",
  },
  {
    id: "sayi",
    index: "03",
    label: "Megazeka-Sayı",
    role: "ITN · TDK biçimi",
    isFamily: true,
    previewLabel: "Sayılar rakama çevrildi",
    preview: "ıı yarın saat 14.30'da toplantım var bir de şey boş ver onu sil bana kısa bir gündem hazırla",
  },
  {
    id: "dikte",
    index: "04",
    label: "Megazeka-Dikte",
    role: "Dolgu & düzeltme",
    isFamily: true,
    previewLabel: "Dolgu ve vazgeçilen kısım temizlendi",
    preview: "Yarın saat 14.30'da toplantım var, bana kısa bir gündem hazırla.",
  },
  {
    id: "temiz",
    index: "05",
    label: "temiz metin",
    role: "Doğrulanmış istem",
    previewLabel: "Gemma 4'e veya yerel API'ye hazır",
    preview: "Yarın saat 14.30'da toplantım var, bana kısa bir gündem hazırla.",
  },
  {
    id: "gemma",
    index: "06",
    label: "Gemma 4",
    role: "Yerel dil modeli",
    previewLabel: "Yerel çıkarım (sunucusuz)",
    preview: "14.30 toplantısı için 3 maddelik kısa gündem taslağı hazırlanıyor…",
  },
  {
    id: "cevap",
    index: "07",
    label: "cevap",
    role: "İsteğe bağlı sesli okuma",
    previewLabel: "Metin çıktısı (+ opsiyonel TTS)",
    preview: "1. Açılış ve hedef (5 dk) · 2. Güncel durum (15 dk) · 3. Sonraki adımlar (10 dk).",
  },
];

export function AssistantSection() {
  const [activeIdx, setActiveIdx] = useState(2);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % STAGES.length);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [playing]);

  const active = STAGES[activeIdx];

  return (
    <section
      id={ASSISTANT.id}
      className="bg-blueprint-dark text-plate-dark-ink border-b border-ink py-24 sm:py-32 relative overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-plate-dark-rule font-mono text-[0.68rem] tracking-[0.12em] uppercase text-plate-dark-muted">
            <span className="text-[#E06C60]">Ek Levha · Masaüstü Uygulaması</span>
            <span>
              <span className="normal-case">{ASSISTANT.version}</span> ·{" "}
              <span lang="en">{ASSISTANT.platform}</span> · 0 Bayt Sunucuya Gider
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10 pb-12 items-end">
            <div className="lg:col-span-7">
              <h2 className="font-display text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[0.95] tracking-[-0.03em] font-light text-plate-dark-ink">
                Megazeka<span className="italic text-[#E06C60]">-Asistan</span>
              </h2>
              <p className="font-editorial italic text-xl sm:text-2xl text-plate-dark-muted mt-3 font-light max-w-[38ch]">
                Mikrofona Türkçe konuşursunuz; tamamen yerel bir zincir konuşmayı temizler ve cevap
                verir.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center lg:items-end xl:items-center lg:justify-end gap-4">
              <a
                href={ASSISTANT.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 bg-plate-dark-ink text-plate-dark px-5 py-3 font-mono text-[0.74rem] tracking-[0.08em] uppercase hover:bg-[#E06C60] hover:text-plate-dark-ink transition-colors"
              >
                <span>
                  <span lang="en">GitHub</span> / İndir (
                  <span className="normal-case">{ASSISTANT.version}</span>)
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <span className="font-mono text-[0.68rem] text-plate-dark-muted">
                Windows · İlk açılış {ASSISTANT.downloadSize}
              </span>
            </div>
          </div>
        </Reveal>

        {/* Interactive 7-stage signal chain */}
        <Reveal delay={90}>
          <div className="border border-plate-dark-rule bg-plate-dark-soft/75 p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
              <span className="font-mono text-[0.66rem] tracking-[0.1em] uppercase text-plate-dark-muted">
                Şek. EK.1 · Yerel Sinyal Zinciri (Örnek Akış)
              </span>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex items-center gap-2 border border-plate-dark-rule px-3 py-1.5 font-mono text-[0.66rem] tracking-[0.08em] uppercase text-plate-dark-ink hover:border-[#E06C60] hover:text-[#E06C60] transition-colors cursor-pointer"
              >
                {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                <span>{playing ? "Duraklat" : "Akışı oynat"}</span>
              </button>
            </div>

            {/* Horizontal / wrapping schematic nodes */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {STAGES.map((st, idx) => {
                const isActive = idx === activeIdx;
                const isPast = idx < activeIdx;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      setPlaying(false);
                      setActiveIdx(idx);
                    }}
                    className={cn(
                      "text-left p-3.5 border transition-all duration-200 cursor-pointer relative flex flex-col justify-between min-h-[104px]",
                      isActive
                        ? "border-[#E06C60] bg-[#E06C60]/12"
                        : isPast
                        ? "border-plate-dark-ink/35 bg-plate-dark/60"
                        : "border-plate-dark-rule bg-plate-dark/30 hover:border-plate-dark-muted"
                    )}
                  >
                    <div className="flex items-center justify-between font-mono text-[0.6rem] tracking-[0.08em]">
                      <span className={isActive ? "text-[#E06C60]" : "text-plate-dark-muted"}>
                        {st.index}
                      </span>
                      {idx === 0 && <Mic className="w-3 h-3 text-plate-dark-muted" />}
                      {idx === STAGES.length - 1 && (
                        <Volume2 className="w-3 h-3 text-plate-dark-muted" />
                      )}
                      {st.isFamily && (
                        <span className="text-[0.55rem] uppercase text-[#E06C60] border border-[#E06C60]/40 px-1">
                          MZ
                        </span>
                      )}
                    </div>
                    <div className="mt-3">
                      <div
                        className={cn(
                          "font-serif text-[1rem] leading-tight",
                          isActive ? "text-plate-dark-ink font-medium" : "text-plate-dark-ink/85"
                        )}
                      >
                        {st.label}
                      </div>
                      <div className="font-mono text-[0.6rem] text-plate-dark-muted mt-1 leading-snug">
                        {st.role}
                      </div>
                    </div>
                    {idx < STAGES.length - 1 && (
                      <span
                        className={cn(
                          "hidden lg:block absolute -right-[7px] top-1/2 -translate-y-1/2 font-mono text-[0.65rem] z-10",
                          isPast || isActive ? "text-[#E06C60]" : "text-plate-dark-rule"
                        )}
                        aria-hidden="true"
                      >
                        →
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active stage live readout */}
            <div className="mt-6 border-t border-plate-dark-rule pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-3">
                <div className="font-mono text-[0.62rem] uppercase tracking-[0.1em] text-[#E06C60]">
                  Aşama {active.index} · <span className="normal-case">{active.label}</span>
                </div>
                <div className="font-mono text-[0.72rem] text-plate-dark-muted mt-1">
                  {active.previewLabel}
                </div>
              </div>
              <div className="lg:col-span-9">
                <p className="font-serif text-xl sm:text-2xl leading-relaxed text-plate-dark-ink">
                  {active.preview}
                </p>
                <p className="font-mono text-[0.62rem] text-plate-dark-muted/70 mt-3">
                  * Yukarıdaki metin, her aşamanın rolünü göstermek için hazırlanmış açıklayıcı bir
                  örnek akıştır.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Three exact architectural facts */}
        <Reveal delay={140}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 pt-8 border-t border-plate-dark-rule">
            <div>
              <div className="font-mono text-[0.64rem] uppercase tracking-[0.1em] text-plate-dark-muted">
                Gizlilik
              </div>
              <h3 className="font-serif text-xl text-plate-dark-ink mt-1.5">
                Ses ve metin hiçbir sunucuya gitmez
              </h3>
              <p className="text-[0.86rem] text-plate-dark-muted mt-1.5 leading-relaxed">
                Tüm boru hattı — Whisper, Megazeka-Sayı, Megazeka-Dikte ve Gemma 4 — kendi
                bilgisayarınızda çalışır.
              </p>
            </div>
            <div className="md:border-l md:border-plate-dark-rule md:pl-6">
              <div className="font-mono text-[0.64rem] uppercase tracking-[0.1em] text-plate-dark-muted">
                İlk Kurulum
              </div>
              <h3 className="font-serif text-xl text-plate-dark-ink mt-1.5">
                Yaklaşık 7–10 GB model indirilir
              </h3>
              <p className="text-[0.86rem] text-plate-dark-muted mt-1.5 leading-relaxed">
                İlk açılışta seçilen/önerilen Gemma sürümüne göre ağırlıklar indirilir; sonrasında
                tamamen çevrimdışıdır.
              </p>
            </div>
            <div className="md:border-l md:border-plate-dark-rule md:pl-6">
              <div className="font-mono text-[0.64rem] uppercase tracking-[0.1em] text-plate-dark-muted">
                Entegrasyon
              </div>
              <h3 className="font-serif text-xl text-plate-dark-ink mt-1.5">
                Yerel, OpenAI uyumlu API
              </h3>
              <p className="text-[0.86rem] text-plate-dark-muted mt-1.5 leading-relaxed">
                Ajanlara ve diğer yerel araçlara bağlanabilmek için standart OpenAI uyumlu bir yerel
                uç nokta sunar.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
