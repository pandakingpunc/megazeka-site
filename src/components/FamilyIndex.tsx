import { FAMILY } from "@/data/family";
import { ArrowUpRight, SevenStar, styleVars } from "./primitives";

export function FamilyIndex() {
  return (
    <section id="aile" className="section family" aria-labelledby="aile-baslik">
      <div className="shell">
        <header className="section-head ">
          <p className="eyebrow">
            <span className="eyebrow__no">01</span>
            Aile
            <SevenStar className="eyebrow__star" />
          </p>
          <div className="section-head__grid">
            <h2 id="aile-baslik" className="section-title">
              Tek bir dev model değil.{" "}
              <br />
              <em>Yedi küçük uzman.</em>
            </h2>
            <div className="section-head__lead">
              <p>
                Mega Zeka, Türkçenin belirli bir işini iyi yapmak için ayrı ayrı eğitilmiş küçük
                modellerden oluşan bir aile. Ağırlıkları indirdikten sonra çevrimdışı çalışırlar;
                ücretli bir yapay zekâ API’si kullanmazlar.
              </p>
              <p>
                Fihristteki her satır bir uzmanı anıyor: işi, tabanı, sürümü ve ölçülmüş en iyi
                sonucu. Adına tıklayın, dosyası açılsın.
              </p>
            </div>
          </div>
        </header>

        <div className="family-head " aria-hidden="true">
          <span>№</span>
          <span>Uzman</span>
          <span>İş ve taban</span>
          <span>Öne çıkan sonuç</span>
          <span />
        </div>

        <ol className="family-list " aria-label="Aile fihristi">
          {FAMILY.map((member) => (
            <li key={member.id}>
              <a
                href={`#${member.id}`}
                className="family-row"
                style={styleVars({ "--row-accent": member.accent })}
              >
                <span className="family-row__no" aria-hidden="true">
                  {member.no}
                </span>

                <span className="family-row__id">
                  <span className="family-row__name">{member.displayName}</span>
                  <span className="family-row__version">
                    <span className="family-row__dot" aria-hidden="true" />
                    {member.version}
                  </span>
                </span>

                <span className="family-row__task">
                  <span className="family-row__task-main">{member.taskLong}</span>
                  <span className="family-row__base">
                    <span className="family-row__base-label">taban</span>
                    <code>{member.base}</code>
                  </span>
                </span>

                <span className="family-row__result">{member.highlight}</span>

                <span className="family-row__arrow" aria-hidden="true">
                  <ArrowUpRight />
                </span>
              </a>
            </li>
          ))}
        </ol>

        <div className="family-footnote ">
          <span className="family-footnote__mark" aria-hidden="true">
            +
          </span>
          <p>
            Ek olarak <a className="inline-link" href="#asistan">Megazeka-Asistan</a>, ailenin
            uzmanlarını Whisper ve Gemma 4 ile tek bir yerel zincirde buluşturur:{" "}
            <span className="family-footnote__chain">
              Whisper <span aria-hidden="true">→</span> Megazeka-Sayı{" "}
              <span aria-hidden="true">→</span> Megazeka-Dikte <span aria-hidden="true">→</span>{" "}
              Gemma 4
            </span>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
