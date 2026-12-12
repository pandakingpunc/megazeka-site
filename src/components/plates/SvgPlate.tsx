import { useState } from "react";
import { MODELS } from "../../data/models";
import { cn } from "../../utils/cn";
import { ChapterShell } from "../ChapterShell";
import { Reveal } from "../Reveal";

type OverlayMode = "cakisma" | "hedef" | "gozlenen";

const LINEAGE = [
  {
    ver: "v1 / v1.1",
    title: "SFT (16.000 kanonik SVG)",
    desc: "128×128 tuvalde yalnızca <path> öğelerinden oluşan kanonik veriyle gözetimli ince ayar.",
    status: "done",
  },
  {
    ver: "Döngü kesici",
    title: "Render oranı %100",
    desc: "Sonsuz tekrarları kesen çıkarım katmanı geçerli XML / render oranını %100'e taşıdı.",
    status: "done",
  },
  {
    ver: "v1.2 (beta)",
    title: "GRPO (render + CLIP ödülü)",
    desc: "Görselden SVG SSIM 0,541'e çıktı; ancak ön plan IoU 0,30'da kaldı ve yazıdan SVG'de tabanın gerisine düştü.",
    status: "current",
  },
  {
    ver: "v1.3",
    title: "Görsel ödüllü GRPO (IoU, renk, kenar)",
    desc: "Kod ve ödül fonksiyonları hazırlandı ama çalıştırılmadı. Arşivde açık olarak duruyor.",
    status: "unrun",
  },
];

export function SvgPlate() {
  const model = MODELS[6];
  const [overlay, setOverlay] = useState<OverlayMode>("cakisma");

  const showTarget = overlay === "hedef" || overlay === "cakisma";
  const showObserved = overlay === "gozlenen" || overlay === "cakisma";

  return (
    <ChapterShell
      model={model}
      tone="archive"
      extraBadge={
        <span className="ink-stamp text-vermilion">
          Beta · Hedefe Ulaşılamadı · Kaynak Ayrılmıyor
        </span>
      }
      lead={
        <p>
          <span className="font-mono text-[0.84rem] text-ink">google/gemma-4-E4B-it</span> modeline
          görselden ve yazıdan SVG çizmeyi öğretme denemesi. Bir araştırma atölyesinde{" "}
          <em>çalışmayan</em> deneyin de çalışanınki kadar açıkça belgelenmesi gerekir — kod, veri
          hattı, ödül fonksiyonları ve çalıştırılmamış v1.3 eğitimi herkese açık.
        </p>
      }
    >
      {/* Editorial Post-Mortem Quote */}
      <Reveal>
        <blockquote className="border-l-2 border-vermilion pl-6 sm:pl-8 py-2 mb-10 max-w-[72ch]">
          <p className="font-editorial italic text-xl sm:text-2xl leading-[1.45] text-ink">
            &ldquo;Model görseldeki rengi ve konumu buluyor ama biçimi tutturamıyor. 50 test
            görselinde ön plan IoU 0,30: kalp ovale dönüşüyor, ok üçgen oluyor, yıldız
            parçalanıyor. Yazıdan SVG&rsquo;de taban modelin bile gerisinde.&rdquo;
          </p>
        </blockquote>
      </Reveal>

      {/* 128×128 Schematic Triptych */}
      <Reveal delay={80}>
        <div className="border border-ink bg-paper-warm p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-3 mb-6">
            <div>
              <span className="font-mono text-[0.66rem] tracking-[0.1em] uppercase text-ink-muted">
                Şek. 7.1 · 128×128 Tuval — Nitel Hata Betimlemesi
              </span>
              <span className="block font-mono text-[0.62rem] text-ink-faint mt-0.5">
                * Şematik illüstrasyon: rapordaki nitel gözlemi temsil eder (ham model çıktısı değildir).
              </span>
            </div>
            <div className="inline-flex border border-ink">
              {(
                [
                  ["hedef", "Hedef"],
                  ["gozlenen", "Gözlenen eğilim"],
                  ["cakisma", "Çakışma"],
                ] as [OverlayMode, string][]
              ).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setOverlay(k)}
                  className={cn(
                    "px-2.5 py-1 font-mono text-[0.64rem] tracking-[0.06em] uppercase transition-colors cursor-pointer",
                    overlay === k ? "bg-ink text-paper" : "text-ink-muted hover:text-ink"
                  )}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {/* 1. Heart -> Oval */}
            <figure className="flex flex-col">
              <div className="border border-rule bg-drafting aspect-square p-4 relative">
                <span className="absolute top-2 left-2 font-mono text-[0.58rem] text-ink-faint">
                  0,0
                </span>
                <span className="absolute bottom-2 right-2 font-mono text-[0.58rem] text-ink-faint">
                  128,128
                </span>
                <svg viewBox="0 0 128 128" className="w-full h-full">
                  {showObserved && (
                    <ellipse
                      cx="64"
                      cy="66"
                      rx="36"
                      ry="28"
                      fill="#B83227"
                      fillOpacity={overlay === "cakisma" ? 0.38 : 0.72}
                      stroke="#B83227"
                      strokeWidth="1.2"
                      className="transition-all duration-300"
                    />
                  )}
                  {showTarget && (
                    <path
                      d="M64 102 C28 78, 18 52, 34 36 C46 24, 58 32, 64 44 C70 32, 82 24, 94 36 C110 52, 100 78, 64 102 Z"
                      fill={overlay === "hedef" ? "#191815" : "none"}
                      fillOpacity={overlay === "hedef" ? 0.12 : 0}
                      stroke="#191815"
                      strokeWidth="1.5"
                      strokeDasharray={overlay === "cakisma" ? "4 3" : undefined}
                      className="transition-all duration-300"
                    />
                  )}
                </svg>
              </div>
              <figcaption className="mt-2.5 flex items-baseline justify-between font-mono text-[0.72rem]">
                <span className="text-ink">Kalp → Oval</span>
                <span className="text-ink-faint text-[0.64rem]">girinti kayboluyor</span>
              </figcaption>
            </figure>

            {/* 2. Arrow -> Triangle */}
            <figure className="flex flex-col">
              <div className="border border-rule bg-drafting aspect-square p-4 relative">
                <span className="absolute top-2 left-2 font-mono text-[0.58rem] text-ink-faint">
                  0,0
                </span>
                <span className="absolute bottom-2 right-2 font-mono text-[0.58rem] text-ink-faint">
                  128,128
                </span>
                <svg viewBox="0 0 128 128" className="w-full h-full">
                  {showObserved && (
                    <polygon
                      points="30,34 100,64 30,94"
                      fill="#1E3A5F"
                      fillOpacity={overlay === "cakisma" ? 0.38 : 0.72}
                      stroke="#1E3A5F"
                      strokeWidth="1.2"
                      className="transition-all duration-300"
                    />
                  )}
                  {showTarget && (
                    <path
                      d="M22 52 H68 V32 L106 64 L68 96 V76 H22 Z"
                      fill={overlay === "hedef" ? "#191815" : "none"}
                      fillOpacity={overlay === "hedef" ? 0.12 : 0}
                      stroke="#191815"
                      strokeWidth="1.5"
                      strokeDasharray={overlay === "cakisma" ? "4 3" : undefined}
                      className="transition-all duration-300"
                    />
                  )}
                </svg>
              </div>
              <figcaption className="mt-2.5 flex items-baseline justify-between font-mono text-[0.72rem]">
                <span className="text-ink">Ok → Üçgen</span>
                <span className="text-ink-faint text-[0.64rem]">gövde yutuluyor</span>
              </figcaption>
            </figure>

            {/* 3. Star -> Shattered */}
            <figure className="flex flex-col">
              <div className="border border-rule bg-drafting aspect-square p-4 relative">
                <span className="absolute top-2 left-2 font-mono text-[0.58rem] text-ink-faint">
                  0,0
                </span>
                <span className="absolute bottom-2 right-2 font-mono text-[0.58rem] text-ink-faint">
                  128,128
                </span>
                <svg viewBox="0 0 128 128" className="w-full h-full">
                  {showObserved && (
                    <g
                      fill="#8A6520"
                      fillOpacity={overlay === "cakisma" ? 0.42 : 0.72}
                      stroke="#8A6520"
                      strokeWidth="1.1"
                      className="transition-all duration-300"
                    >
                      <path d="M58 28 L72 48 L50 54 Z" />
                      <path d="M78 52 L100 58 L80 72 Z" />
                      <path d="M34 62 L58 68 L44 92 Z" />
                      <path d="M68 78 L86 96 L64 90 Z" />
                    </g>
                  )}
                  {showTarget && (
                    <path
                      d="M64 20 L76 48 L106 50 L83 70 L90 100 L64 84 L38 100 L45 70 L22 50 L52 48 Z"
                      fill={overlay === "hedef" ? "#191815" : "none"}
                      fillOpacity={overlay === "hedef" ? 0.12 : 0}
                      stroke="#191815"
                      strokeWidth="1.5"
                      strokeDasharray={overlay === "cakisma" ? "4 3" : undefined}
                      className="transition-all duration-300"
                    />
                  )}
                </svg>
              </div>
              <figcaption className="mt-2.5 flex items-baseline justify-between font-mono text-[0.72rem]">
                <span className="text-ink">Yıldız → Parçalanmış</span>
                <span className="text-ink-faint text-[0.64rem]">yalnız &lt;path&gt;</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </Reveal>

      {/* Bottom: Metrics table + Version lineage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-10">
        <Reveal className="lg:col-span-6">
          <h3 className="font-mono text-[0.68rem] tracking-[0.1em] uppercase text-ink-muted mb-3">
            Tablo 7.1 · Taban E4B vs v1.2 + Döngü Kesici
          </h3>
          <div className="border-t-2 border-b border-ink">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-rule font-mono text-[0.65rem] uppercase tracking-[0.08em] text-ink-muted">
                  <th className="py-2.5 pr-3 font-medium">Metrik</th>
                  <th className="py-2.5 px-3 text-right font-medium">Taban E4B</th>
                  <th className="py-2.5 pl-3 text-right font-medium text-ink normal-case">
                    v1.2 + döngü kesici
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule text-[0.9rem]">
                <tr>
                  <td className="py-3 pr-3 text-ink">Geçerli XML / render oranı</td>
                  <td className="py-3 px-3 text-right font-mono text-[0.82rem] text-ink-muted tabular-nums">
                    %86 / %85
                  </td>
                  <td className="py-3 pl-3 text-right font-mono text-[0.84rem] font-semibold text-ink tabular-nums">
                    %100 / %100
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-3 text-ink">Görselden SVG SSIM</td>
                  <td className="py-3 px-3 text-right font-mono text-[0.82rem] text-ink-muted tabular-nums">
                    0,363
                  </td>
                  <td className="py-3 pl-3 text-right font-mono text-[0.84rem] font-semibold text-ink tabular-nums">
                    0,541
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-3 text-ink">Yazıdan SVG CLIP</td>
                  <td className="py-3 px-3 text-right font-mono text-[0.84rem] font-semibold text-prussian tabular-nums">
                    0,288
                  </td>
                  <td className="py-3 pl-3 text-right font-mono text-[0.82rem] text-vermilion tabular-nums">
                    0,267 ↓
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-3 text-ink-soft">Yazıdan SVG medyan uzunluk</td>
                  <td className="py-3 px-3 text-right font-mono text-[0.82rem] text-ink-muted">
                    —
                  </td>
                  <td className="py-3 pl-3 text-right font-mono text-[0.82rem] text-ink tabular-nums">
                    171 token
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-3 text-ink">Ön plan IoU (50 test görseli)</td>
                  <td className="py-3 px-3 text-right font-mono text-[0.82rem] text-ink-muted">
                    —
                  </td>
                  <td className="py-3 pl-3 text-right font-mono text-[0.84rem] font-semibold text-vermilion tabular-nums">
                    0,30
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-2.5 font-mono text-[0.66rem] text-ink-muted">
            Yazıdan SVG CLIP skorunda taban model (<strong className="text-prussian">0,288</strong>)
            v1.2&rsquo;nin önündedir.
          </p>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-6">
          <h3 className="font-mono text-[0.68rem] tracking-[0.1em] uppercase text-ink-muted mb-3">
            Sürüm Soy Ağacı
          </h3>
          <ol className="border-t border-rule divide-y divide-rule">
            {LINEAGE.map((item) => (
              <li key={item.ver} className="py-3.5 grid grid-cols-[6.5rem_1fr] gap-4 items-start">
                <span
                  className={cn(
                    "font-mono text-[0.72rem] tracking-[0.03em] pt-0.5",
                    item.status === "current"
                      ? "text-vermilion font-semibold"
                      : item.status === "unrun"
                      ? "text-ink-faint italic"
                      : "text-ink font-medium"
                  )}
                >
                  {item.ver}
                </span>
                <div>
                  <div className="font-serif text-[1.05rem] text-ink flex flex-wrap items-center gap-2">
                    <span>{item.title}</span>
                    {item.status === "unrun" && (
                      <span className="font-mono text-[0.58rem] uppercase tracking-[0.08em] border border-dashed border-ink-muted px-1.5 py-0.5 text-ink-muted">
                        çalıştırılmadı
                      </span>
                    )}
                  </div>
                  <p className="text-[0.84rem] text-ink-soft leading-relaxed mt-0.5">{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </ChapterShell>
  );
}
