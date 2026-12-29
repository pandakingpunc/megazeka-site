import { useState } from "react";
import { AUTHOR, FAMILY } from "@/data/family";
import { ArrowRightIcon, ArrowUpRightIcon, GitHubIcon } from "./Icons";

const SPEC_CHIPS = [
  "11 Yerel Model",
  "RTX 4060 8 GB",
  "Colab Pro L4 / A100",
  "%100 Çevrimdışı",
  "Açık Kaynak",
];

export function Hero() {
  const [selectedId, setSelectedId] = useState<string>(FAMILY[0].id);
  const active = FAMILY.find((m) => m.id === selectedId) ?? FAMILY[0];

  return (
    <section id="top" className="hero-docs" aria-labelledby="hero-title">
      <nav className="breadcrumb" aria-label="Sayfa yolu">
        <span>Dokümantasyon</span>
        <span className="breadcrumb__sep" aria-hidden="true">
          /
        </span>
        <span>Genel Bakış</span>
        <span className="breadcrumb__sep" aria-hidden="true">
          /
        </span>
        <span className="breadcrumb__current">Türkçe Uzman Modelleri</span>
      </nav>

      <h1 id="hero-title" className="hero-docs__title">
        Türkçe için on bir küçük uzman model
      </h1>

      <p className="hero-docs__lead">
        {AUTHOR.name} tarafından RTX 4060 8 GB ve Colab Pro L4 / A100 üzerinde eğitilen,
        ağırlıkları indirildikten sonra tamamen çevrimdışı çalışan, açık kodlu ve açık verili on bir
        küçük Türkçe uzman model ile Megazeka-Asistan ses hattı. Ham çıktılar, dürüst ölçümler ve
        sınırlarıyla.
      </p>

      <ul className="spec-chips" aria-label="Temel özellikler">
        {SPEC_CHIPS.map((chip) => (
          <li key={chip} className="spec-chip">
            {chip}
          </li>
        ))}
      </ul>

      <div className="hero-docs__actions">
        <a href="#uzmanlar" className="btn btn--primary">
          Uzmanları incele
        </a>
        <a
          href={AUTHOR.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--outline"
        >
          <GitHubIcon />
          <span>GitHub deposu</span>
        </a>
      </div>

      <div className="proof-section" aria-labelledby="kanit-paneli-baslik">
        <h2 id="kanit-paneli-baslik" className="section-subhead">
          Kanıt Paneli
        </h2>

        <div className="proof-tabs" role="tablist" aria-label="Uzman kanıt sekmeleri">
          {FAMILY.map((member) => {
            const isSelected = member.id === active.id;
            return (
              <button
                key={member.id}
                type="button"
                role="tab"
                id={`tab-${member.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${member.id}`}
                className="proof-tab"
                onClick={() => setSelectedId(member.id)}
              >
                {member.tabLabel}
              </button>
            );
          })}
        </div>

        <div
          id={`panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${active.id}`}
          className="proof-grid"
        >
          <div className="proof-code-box">
            {active.proofLines.map((line, idx) => (
              <div className="proof-code-row" key={idx}>
                <span className="proof-code-key">Girdi:</span>
                <span>“{line.input}”</span>
                {line.note ? <span className="proof-code-note">({line.note})</span> : null}
                <span className="proof-code-arrow" aria-hidden="true">
                  →
                </span>
                <span className="proof-code-key">Çıktı:</span>
                <span>“{line.output}”</span>
              </div>
            ))}
          </div>

          <div className="proof-verify-box">
            <p className="proof-verify-text">
              <strong>Doğrulama Notu:</strong> {active.verifyNote}
            </p>
            <div className="proof-verify-links">
              <a href={`#${active.id}`} className="inline-action">
                <span>{active.displayName} dosyasına git</span>
                <ArrowRightIcon size={12} />
              </a>
              <a
                href={active.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-action inline-action--muted"
              >
                <span>GitHub deposu</span>
                <ArrowUpRightIcon size={12} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
