import { ASISTAN_REPO } from "@/data/family";
import { ArrowUpRightIcon } from "./Icons";

const CHAIN = [
  { no: "01", label: "Mikrofon", sub: "Türkçe konuşma", isMz: false },
  { no: "02", label: "Whisper", sub: "sesi yazıya", isMz: false },
  { no: "03", label: "Megazeka-Sayı", sub: "sayılar rakama", isMz: true },
  { no: "04", label: "Megazeka-Dikte", sub: "dolgu ve tekrar gider", isMz: true },
  { no: "05", label: "Temiz metin", sub: "ara çıktı", isMz: false },
  { no: "06", label: "Gemma 4", sub: "cevap üretir", isMz: false },
  { no: "07", label: "Cevap", sub: "isteğe bağlı sesli okuma", isMz: false },
];

export function Assistant() {
  return (
    <section id="asistan" className="docs-section" aria-labelledby="asistan-baslik">
      <div className="dossier__head">
        <div className="dossier__title-group">
          <div className="dossier__title-row">
            <h2 id="asistan-baslik" className="docs-section__title" style={{ marginBottom: 0 }}>
              Megazeka-Asistan
            </h2>
            <span className="version-pill">v0.1.0 · Windows</span>
          </div>
          <p className="dossier__tagline">
            Konuşma evden çıkmaz — tamamen yerel sesli asistan zinciri.
          </p>
        </div>

        <a
          className="btn btn--outline"
          href={ASISTAN_REPO}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>GitHub’da megazeka-asistan</span>
          <ArrowUpRightIcon size={13} />
        </a>
      </div>

      <div className="dossier__prose">
        <p>
          Mikrofona Türkçe konuşursunuz; tamamen yerel bir zincir konuşmayı temizler ve cevap
          verir. Ses ve metin hiçbir sunucuya gitmez.
        </p>
        <p>
          İlk açılışta, donanımınıza göre önerilen Gemma sürümüne bağlı olarak yaklaşık 7–10 GB
          model indirilir. Dış ajanlara bağlanabilmek için yerel, OpenAI uyumlu bir API sunar.
        </p>
      </div>

      <ol className="pipeline-list" aria-label="Yerel ses ve metin zinciri">
        {CHAIN.map((step) => (
          <li
            key={step.no}
            className={`pipeline-step${step.isMz ? " pipeline-step--mz" : ""}`}
          >
            <span className="pipeline-step__idx">{step.no}</span>
            <span className="pipeline-step__name">{step.label}</span>
            <span className="pipeline-step__sub">{step.sub}</span>
          </li>
        ))}
      </ol>

      <div className="summary-trio">
        <div className="summary-cell">
          <p className="summary-cell__label">Yerinde</p>
          <p className="summary-cell__value">Sunucuya çıkmaz</p>
          <p className="summary-cell__desc">Ses kaydı ve metin yalnızca kendi makinenizde kalır.</p>
        </div>
        <div className="summary-cell">
          <p className="summary-cell__label">İlk açılış</p>
          <p className="summary-cell__value">Yaklaşık 7–10 GB</p>
          <p className="summary-cell__desc">Önerilen Gemma 4 sürümüne göre tek seferde indirilir.</p>
        </div>
        <div className="summary-cell">
          <p className="summary-cell__label">Ajanlar</p>
          <p className="summary-cell__value">Yerel OpenAI API</p>
          <p className="summary-cell__desc">Diğer araç ve ajanlara doğrudan yerel uç noktayla bağlanır.</p>
        </div>
      </div>
    </section>
  );
}
