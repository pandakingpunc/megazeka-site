import { ASISTAN_REPO } from "@/data/family";
import { ModuleLabel } from "./ChapterParts";
import { ArrowLink, ArrowRight, styleVars } from "./primitives";

const CHAIN: { label: string; sub: string; tone: string }[] = [
  { label: "Mikrofon", sub: "Türkçe konuşma", tone: "#F1EBDD" },
  { label: "Whisper", sub: "sesi yazıya", tone: "#F1EBDD" },
  { label: "Megazeka-Sayı", sub: "sayılar rakama", tone: "#7F95FF" },
  { label: "Megazeka-Dikte", sub: "dolgu ve tekrar gider", tone: "#C79BE0" },
  { label: "temiz metin", sub: "ara çıktı", tone: "#F1EBDD" },
  { label: "Gemma 4", sub: "cevap üretir", tone: "#F1EBDD" },
  { label: "cevap", sub: "isteğe bağlı sesli okuma", tone: "#F1EBDD" },
];

function Waveform() {
  const bars = Array.from({ length: 56 }, (_, index) => {
    const progress = index / 55;
    const envelope = 30 + 58 * Math.abs(Math.sin(progress * Math.PI));
    const texture =
      0.4 + 0.6 * Math.abs(Math.sin(index * 1.73) * Math.cos(index * 0.41 + 0.6));
    return Math.max(8, Math.round(envelope * texture));
  });

  return (
    <div className="wave" aria-hidden="true">
      {bars.map((height, index) => (
        <span
          key={index}
          style={{
            height: `${height}%`,
            background: index >= 20 && index <= 27 ? "var(--asistan-accent)" : undefined,
            opacity: index >= 58 ? 0.3 : index % 7 === 0 ? 1 : 0.62,
          }}
        />
      ))}
    </div>
  );
}

export function Assistant() {
  return (
    <section id="asistan" className="asistan" aria-labelledby="asistan-baslik">
      <div className="shell">
        <div className="asistan__meta ">
          <span className="asistan__meta-left">
            <span className="asistan__meta-no">Ek</span>
            Masaüstü uygulaması
          </span>
          <span className="asistan__meta-right">v0.1.0 · Windows</span>
        </div>

        <div className="asistan__head ">
          <h2 id="asistan-baslik" className="asistan__title" aria-label="Megazeka-Asistan">
            <span className="asistan__prefix" aria-hidden="true">
              Megazeka
            </span>
            <span className="asistan__name" aria-hidden="true">
              Asistan
            </span>
          </h2>
          <Waveform />
        </div>

        <div className="asistan__lead-row ">
          <p className="asistan__tagline">
            Konuşma
            <br />
            <em>evden çıkmaz.</em>
          </p>
          <div className="asistan__copy">
            <p>
              Mikrofona Türkçe konuşursunuz; tamamen yerel bir zincir konuşmayı temizler ve cevap
              verir. Ses ve metin hiçbir sunucuya gitmez.
            </p>
            <p>
              İlk açılışta, önerilen Gemma sürümüne göre yaklaşık 7–10 GB model indirilir. Ajanlara
              bağlanabilmek için yerel, OpenAI uyumlu bir API sunar.
            </p>
          </div>
        </div>

        <div className="chain-wrap ">
          <ModuleLabel aside="mikrofon → cevap">Yerel zincir</ModuleLabel>
          <ol className="chain" aria-label="Ses ve metin zinciri">
            {CHAIN.map((node, index) => (
              <li
                className="chain__item"
                key={node.label}
                style={styleVars({ "--node": node.tone })}
              >
                <span className="chain__node">
                  <span className="chain__dot" aria-hidden="true" />
                  <span className="chain__label">{node.label}</span>
                  <span className="chain__sub">{node.sub}</span>
                </span>
                {index < CHAIN.length - 1 ? (
                  <span className="chain__arrow" aria-hidden="true">
                    <ArrowRight />
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
        </div>

        <ul className="asistan__facts ">
          <li>
            <span className="asistan__fact-label">Yerinde</span>
            <p>Ses ve metin hiçbir sunucuya gitmez.</p>
          </li>
          <li>
            <span className="asistan__fact-label">İlk açılış</span>
            <p>Yaklaşık 7–10 GB model indirilir.</p>
          </li>
          <li>
            <span className="asistan__fact-label">Ajanlar</span>
            <p>Yerel, OpenAI uyumlu bir API sunar.</p>
          </li>
        </ul>

        <div className="asistan__foot ">
          <p className="mono-label">Megazeka-Asistan · v0.1.0 · Windows</p>
          <ArrowLink href={ASISTAN_REPO}>GitHub’da megazeka-asistan</ArrowLink>
        </div>
      </div>
    </section>
  );
}
