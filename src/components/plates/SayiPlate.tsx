import { useState } from "react";
import { MODELS } from "../../data/models";
import { cn } from "../../utils/cn";
import { ChapterShell, MarginNote } from "../ChapterShell";
import { Reveal } from "../Reveal";

interface ItnExample {
  id: string;
  category: string;
  beforePrefix: string;
  beforeSpan: string;
  beforeSuffix: string;
  afterPrefix: string;
  afterSpan: string;
  afterSuffix: string;
  unchanged?: boolean;
  note: string;
}

const ITN_EXAMPLES: ItnExample[] = [
  {
    id: "para",
    category: "Para birimi",
    beforePrefix: "toplam ",
    beforeSpan: "bin iki yüz elli lira elli kuruş",
    beforeSuffix: "",
    afterPrefix: "toplam ",
    afterSpan: "1.250,50 TL",
    afterSuffix: "",
    note: "TDK binlik nokta ve ondalık virgül kuralı",
  },
  {
    id: "yuzde",
    category: "Yüzde",
    beforePrefix: "",
    beforeSpan: "yüzde on iki buçuk",
    beforeSuffix: " indirim",
    afterPrefix: "",
    afterSpan: "%12,5",
    afterSuffix: " indirim",
    note: "Türkçede % işareti sayının önünde, boşluksuz",
  },
  {
    id: "saat",
    category: "Saat",
    beforePrefix: "saat ",
    beforeSpan: "on dört otuzda",
    beforeSuffix: " görüşelim",
    afterPrefix: "saat ",
    afterSpan: "14.30'da",
    afterSuffix: " görüşelim",
    note: "TDK saat ayıracı nokta ve kesmeyle ek",
  },
  {
    id: "tarih",
    category: "Tarih",
    beforePrefix: "",
    beforeSpan: "sekiz kasım iki bin yirmi altıda",
    beforeSuffix: " doğdu",
    afterPrefix: "",
    afterSpan: "8 Kasım 2026'da",
    afterSuffix: " doğdu",
    note: "Ay adı büyük harf, yıl rakamla ve kesmeli",
  },
  {
    id: "fiil",
    category: "Bağlam koruması",
    beforePrefix: "akşam yemeğini ",
    beforeSpan: "yedi",
    beforeSuffix: "",
    afterPrefix: "akşam yemeğini ",
    afterSpan: "yedi",
    afterSuffix: "",
    unchanged: true,
    note: "Sayı değil fiil — kural sistemi “7” yazardı, model dokunmaz",
  },
];

export function SayiPlate() {
  const model = MODELS[1];
  const [activeId, setActiveId] = useState(ITN_EXAMPLES[0].id);
  const [showNormalized, setShowNormalized] = useState(true);

  const active = ITN_EXAMPLES.find((e) => e.id === activeId) ?? ITN_EXAMPLES[0];

  return (
    <ChapterShell
      model={model}
      tone="tinted"
      lead={
        <p>
          Ses tanıma sistemlerinin sözle yazdığı sayıları <strong className="font-medium text-ink">TDK kurallarına</strong>{" "}
          uygun rakam biçimine çevirir, sayı olmayan metne dokunmamaya çalışır. Asıl zorluk bağlamı
          ayırt etmektir: <em>&ldquo;yedi&rdquo;</em> hem sayı hem fiil, <em>&ldquo;ona&rdquo;</em>{" "}
          hem 10 hem zamir olabilir.
        </p>
      }
    >
      {/* Full-width interactive ITN specimen stage */}
      <Reveal>
        <div className="border border-ink bg-paper-warm">
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-3.5 border-b border-rule">
            <span className="font-mono text-[0.66rem] tracking-[0.1em] uppercase text-ink-muted">
              Şek. 2.1 · Bağlam Terazisi — Ters Metin Normalleştirme (ITN)
            </span>
            <button
              type="button"
              onClick={() => setShowNormalized((v) => !v)}
              className="font-mono text-[0.68rem] tracking-[0.06em] uppercase border border-ink px-3 py-1 hover:bg-ink hover:text-paper transition-colors cursor-pointer"
            >
              {showNormalized ? "Ham ses çıktısını göster" : "Megazeka-Sayı çıktısını göster"}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left selector list */}
            <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-rule divide-y divide-rule">
              {ITN_EXAMPLES.map((ex, i) => {
                const isSelected = ex.id === active.id;
                return (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => {
                      setActiveId(ex.id);
                      setShowNormalized(true);
                    }}
                    className={cn(
                      "w-full text-left px-5 sm:px-6 py-3.5 transition-colors cursor-pointer flex items-baseline justify-between gap-3",
                      isSelected ? "bg-paper-deep text-ink" : "hover:bg-paper/70 text-ink-soft"
                    )}
                  >
                    <div className="min-w-0">
                      <div className="font-mono text-[0.62rem] uppercase tracking-[0.09em] text-ink-faint">
                        0{i + 1} · {ex.category}
                      </div>
                      <div className="font-serif text-[1.02rem] truncate mt-0.5">
                        {ex.beforePrefix}
                        {ex.beforeSpan}
                        {ex.beforeSuffix}
                      </div>
                    </div>
                    {ex.unchanged && (
                      <span className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-sage shrink-0">
                        değişmez
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right stage */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between min-h-[270px]">
              <div className="space-y-6">
                <div>
                  <div className="font-mono text-[0.64rem] uppercase tracking-[0.1em] text-ink-faint mb-2">
                    Ses sisteminden çıkan metin
                  </div>
                  <p className="font-serif text-xl sm:text-2xl text-ink-muted leading-snug">
                    {active.beforePrefix}
                    <span className="border-b border-dashed border-ink-muted text-ink-soft pb-0.5">
                      {active.beforeSpan}
                    </span>
                    {active.beforeSuffix}
                  </p>
                </div>

                <div className="border-t border-rule pt-5">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[0.64rem] uppercase tracking-[0.1em] text-prussian">
                      {showNormalized ? "Megazeka-Sayı (v3.0)" : "Önizleme duraklatıldı"}
                    </span>
                    {active.unchanged && showNormalized && (
                      <span className="ink-stamp text-sage">Korundu · Değişmez</span>
                    )}
                  </div>
                  <p className="font-serif text-[clamp(1.65rem,3vw,2.45rem)] leading-tight text-ink transition-all duration-300">
                    {showNormalized ? (
                      <>
                        {active.afterPrefix}
                        <span
                          className={cn(
                            "px-1.5 -mx-0.5",
                            active.unchanged
                              ? "bg-sage-soft text-sage"
                              : "bg-prussian-soft text-prussian font-medium"
                          )}
                        >
                          {active.afterSpan}
                        </span>
                        {active.afterSuffix}
                      </>
                    ) : (
                      <span className="text-ink-muted italic">
                        {active.beforePrefix}
                        {active.beforeSpan}
                        {active.beforeSuffix}
                      </span>
                    )}
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-3 border-t border-rule/80 flex flex-wrap items-center justify-between gap-2 font-mono text-[0.7rem] text-ink-muted">
                <span>{active.note}</span>
                {active.unchanged && (
                  <span className="text-vermilion">
                    Kural tabanlı hata: <span className="tashih-strike">yemeğini 7</span>
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Bottom asymmetric metrics & architecture */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-10">
        <Reveal className="lg:col-span-7 space-y-6">
          {/* 627 real sentences proportional visualization */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
              <h3 className="font-mono text-[0.68rem] tracking-[0.1em] uppercase text-ink-muted">
                Şek. 2.2 · <span lang="en">Common Voice</span> — 627 Elle Etiketlenmiş Gerçek Cümle
              </h3>
              <span className="font-mono text-[0.72rem] text-ink tabular-nums">
                v2.5: 590 → <strong className="text-prussian">v3.0: 602 / 627</strong>
              </span>
            </div>

            {/* 627 exact micro-cells rendered via crisp SVG (33 × 19 = 627!) */}
            <div className="border border-rule bg-paper p-4">
              <svg
                viewBox="0 0 330 190"
                className="w-full h-auto"
                role="img"
                aria-label="627 cümlenin 602'si doğru, 25'i hatalı"
              >
                {Array.from({ length: 627 }, (_, i) => {
                  const col = i % 33;
                  const row = Math.floor(i / 33);
                  const isCorrect = i < 602;
                  const isGain = i >= 590 && i < 602;
                  return (
                    <rect
                      key={i}
                      x={col * 10 + 1}
                      y={row * 10 + 1}
                      width="8"
                      height="8"
                      fill={isGain ? "#1E3A5F" : isCorrect ? "#433F37" : "#B83227"}
                      fillOpacity={isGain ? 1 : isCorrect ? 0.82 : 0.9}
                    />
                  );
                })}
              </svg>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-[0.66rem] text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-ink-soft/80 inline-block" /> 590 (v2.5 doğru sayısı)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-prussian inline-block" /> +12 (v3.0 net kazanç)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-vermilion inline-block" /> 25 kalan hata
                </span>
                <span className="ml-auto text-ink-faint">33 × 19 = 627 cümle</span>
              </div>
            </div>
          </div>

          {/* Three compact key numbers */}
          <div className="grid grid-cols-3 gap-4 border-t border-b border-rule py-5">
            <div>
              <div className="font-mono text-[0.62rem] uppercase tracking-[0.08em] text-ink-faint">
                Yeni seçim kümesi
              </div>
              <div className="font-display text-2xl sm:text-3xl text-ink mt-1 tabular-nums">
                189/198
              </div>
              <div className="font-mono text-[0.68rem] text-prussian tabular-nums">%95,5 doğru</div>
            </div>
            <div className="border-l border-rule pl-4">
              <div className="font-mono text-[0.62rem] uppercase tracking-[0.08em] text-ink-faint">
                Yanlış dönüşüm
              </div>
              <div className="font-display text-2xl sm:text-3xl text-ink mt-1 tabular-nums">
                %5,0
              </div>
              <div className="font-mono text-[0.68rem] text-ink-muted tabular-nums">
                %9,2&rsquo;den indi
              </div>
            </div>
            <div className="border-l border-rule pl-4">
              <div className="font-mono text-[0.62rem] uppercase tracking-[0.08em] text-ink-faint">
                Gizli küme 3
              </div>
              <div className="font-display text-2xl sm:text-3xl text-ink mt-1 tabular-nums">
                %97,6
              </div>
              <div className="font-mono text-[0.68rem] text-ink-muted">tam eşleşme</div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="border border-rule bg-paper p-6 space-y-4">
            <h3 className="font-mono text-[0.68rem] tracking-[0.1em] uppercase text-ink-muted">
              Mimari &amp; Ters Veri Üretimi
            </h3>
            <p className="text-[0.9rem] leading-[1.65] text-ink-soft">
              <span className="font-mono text-[0.8rem] text-ink">ByT5-base + LoRA (r=32)</span>.
              Toplam <strong className="font-medium text-ink">142.439 eğitim satırı</strong> var;
              çoğu sentetik ve <em>ters yönde</em> üretildi — önce doğru cümle yazıldı, sonra sözlü
              biçime çevrildi.
            </p>

            {/* 38% unchanged dataset bar */}
            <div className="pt-2">
              <div className="flex justify-between font-mono text-[0.66rem] text-ink-muted mb-1.5">
                <span>Dönüşüm içeren (~%62)</span>
                <span className="text-sage font-medium">Değişmemesi gereken (~%38)</span>
              </div>
              <div className="h-4 w-full flex border border-rule overflow-hidden">
                <div className="h-full bg-prussian/85" style={{ width: "62%" }} />
                <div className="h-full bg-sage/75" style={{ width: "38%" }} />
              </div>
            </div>

            <p className="text-[0.86rem] leading-[1.6] text-ink-soft">
              <strong className="font-medium text-ink">Koruma filtresi</strong>, sayı dışında bir
              sözcüğün değiştiği bölgeleri geri alır. Eğitim RTX 4060&rsquo;ta 9.000 adım, yaklaşık{" "}
              <span className="font-mono text-[0.78rem] text-ink">3 sa 40 dk</span> sürdü.
            </p>
          </div>

          <MarginNote label="Bağlam İkilemi" variant="prussian">
            <span className="font-serif italic text-base text-ink">&ldquo;yedi&rdquo;</span> (7 /
            yemek fiili) ve{" "}
            <span className="font-serif italic text-base text-ink">&ldquo;ona&rdquo;</span> (10 /
            zamir) gibi eş seslilerde bağlama bakmayan bir kural sistemi{" "}
            <span className="font-mono text-[0.8rem] text-vermilion">&ldquo;yemeğini 7&rdquo;</span>{" "}
            üretir. Eğitim verisinin ~%38&rsquo;inin değişmez cümlelerden oluşması bu yüzden
            kritiktir.
          </MarginNote>
        </Reveal>
      </div>
    </ChapterShell>
  );
}
