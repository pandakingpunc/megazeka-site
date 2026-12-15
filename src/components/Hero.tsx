import { useMemo, useState } from "react";
import { FAMILY, type FamilyMember } from "@/data/family";
import { ArrowLink, SevenStar, styleVars } from "./primitives";

const FAN_ANGLES = [-60, -40, -20, 0, 20, 40, 60];
const PETAL_PATH =
  "M371 532 C350 490 338 400 348 290 C354 215 360 162 380 146 C400 162 406 215 412 290 C422 400 410 490 389 532 Z";

function FamilyFan({
  activeId,
  onActivate,
}: {
  activeId: string | null;
  onActivate: (id: string | null) => void;
}) {
  const active = useMemo(
    () => (activeId ? FAMILY.find((member) => member.id === activeId) ?? null : null),
    [activeId]
  );

  return (
    <div className="fan">
      <svg
        className="fan__svg"
        viewBox="0 0 760 620"
        role="group"
        aria-label="Aile yelpazesi: yedi uzmanın sayfasına gitmek için bir yaprağa dokunun."
      >
        <path
          className="fan__arc"
          d="M6 357 A424 424 0 0 1 754 357"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="1.5 9"
          strokeLinecap="round"
        />

        {FAMILY.map((member, index) => (
          <a
            key={member.id}
            className="blade"
            href={`#${member.id}`}
            aria-label={`${member.no} — ${member.displayName}: ${member.task}`}
            style={styleVars({
              "--a": `${FAN_ANGLES[index]}deg`,
              "--i": index,
              "--blade": member.accent,
              "--blade-ink": member.onAccent,
            })}
            onMouseEnter={() => onActivate(member.id)}
            onMouseLeave={() => onActivate(null)}
            onFocus={() => onActivate(member.id)}
            onBlur={() => onActivate(null)}
          >
            <g className="blade__inner">
              <path className="blade__shape" d={PETAL_PATH} fill="var(--blade)" />
              <path
                className="blade__sheen"
                d="M366 512 C348 430 344 280 368 168"
                fill="none"
                stroke="var(--blade-ink)"
                strokeOpacity="0.22"
                strokeWidth="1.2"
                strokeLinecap="round"
                aria-hidden="true"
              />
              <text
                className="blade__glyph"
                x="380"
                y="312"
                textAnchor="middle"
                fill="var(--blade-ink)"
                aria-hidden="true"
              >
                {member.glyph}
              </text>
              <text
                className="blade__no"
                x="380"
                y="486"
                textAnchor="middle"
                fill="var(--blade-ink)"
                aria-hidden="true"
              >
                {member.no}
              </text>
            </g>
          </a>
        ))}

        <g className="fan__pivot" aria-hidden="true">
          <circle cx="380" cy="556" r="44" fill="var(--ink)" />
          <circle
            cx="380"
            cy="556"
            r="44"
            fill="none"
            stroke="var(--paper)"
            strokeOpacity="0.85"
            strokeWidth="1.5"
          />
          <text className="fan__pivot-text" x="380" y="567" textAnchor="middle">
            mz
          </text>
        </g>
      </svg>

      <p className="fan__caption">
        {active ? (
          <>
            <span
              className="fan__caption-dot"
              style={{ background: active.accent }}
              aria-hidden="true"
            />
            <span>
              <strong>{active.no}</strong> · {active.displayName}
              <span className="fan__caption-sep"> — </span>
              {active.task}
            </span>
          </>
        ) : (
          <span className="fan__caption-idle">Yedi uzman, tek aile. Bir yaprağa dokunun.</span>
        )}
      </p>
    </div>
  );
}

export function Hero() {
  const [activeFan, setActiveFan] = useState<string | null>(null);

  const facts: [string, string][] = [
    ["Eğitim", "RTX 4060 · 8 GB ve Colab Pro L4"],
    ["Çalışma", "Yerelde, çevrimdışı. Ücretli API yok."],
    ["Kanıt", "Kod, veri, ham çıktı, tekrar komutu."],
  ];

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="shell hero__shell">
        <div className="hero__meta">
          <p className="hero__eyebrow">
            <span className="hero__dot" aria-hidden="true" />
            Türkçe için küçük modeller ailesi
          </p>
          <p className="hero__meta-right">
            Yerelde eğitildi <span aria-hidden="true">·</span> Çevrimdışı çalışır
          </p>
        </div>

        <div className="hero__grid">
          <div className="hero__title-col">
            <h1 id="hero-title" className="hero__title" aria-label="Mega Zeka">
              <span className="hero__line" aria-hidden="true">
                <span className="hero__word hero__word--one">Mega</span>
              </span>
              <span className="hero__line hero__line--two" aria-hidden="true">
                <span className="hero__word hero__word--two">
                  zeka
                  <SevenStar className="hero__star" />
                </span>
              </span>
            </h1>
          </div>

          <div className="hero__aside">
            <p className="hero__lede">
              Mega Zeka, Türkçenin belirli bir işini iyi yapmak için ayrı ayrı eğitilmiş küçük
              modellerden oluşan bir aile. Yedisi de kendi işine bakar; ağırlıkları indirdiğiniz
              anda çevrimdışı çalışır, hiçbiri ücretli bir yapay zekâ API’sine bağlanmaz.
            </p>
            <ArrowLink href="#aile" className="hero__cta tlink--down">
              Aileyi tanıyın
            </ArrowLink>
          </div>

          <div className="hero__fan">
            <FamilyFan activeId={activeFan} onActivate={setActiveFan} />
          </div>
        </div>

        <dl className="hero__facts">
          {facts.map(([term, description]) => (
            <div key={term} className="hero__fact">
              <dt>{term}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export type { FamilyMember };
