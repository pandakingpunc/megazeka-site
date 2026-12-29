import { FAMILY } from "@/data/family";

export function FamilyIndex() {
  return (
    <section id="aile" className="index-section" aria-labelledby="aile-baslik">
      <div className="index-heading-row">
        <h2 id="aile-baslik" className="index-heading">
          Model Fihristi ve Performans Ölçümleri
        </h2>
        <p className="index-caption">
          Satıra tıklayın, ilgili uzmanın ölçümleri, ham çıktıları ve sınırları açılsın.
        </p>
      </div>

      <div className="docs-table-wrap">
        <table className="docs-table">
          <caption className="sr-only">
            Mega Zeka on bir küçük uzman modelin taban mimarisi, ölçülmüş skoru ve yayın durumu.
          </caption>
          <thead>
            <tr>
              <th scope="col">Model</th>
              <th scope="col">Uzmanlık Alanı</th>
              <th scope="col">Taban Model</th>
              <th scope="col">Metrik / Skor</th>
              <th scope="col">Durum</th>
            </tr>
          </thead>
          <tbody>
            {FAMILY.map((member) => (
              <tr key={member.id}>
                <th scope="row">
                  <a href={`#${member.id}`} className="docs-table__model-link">
                    <span className="docs-table__no" aria-hidden="true">
                      {member.no}
                    </span>
                    <span>{member.shortName}</span>
                  </a>
                </th>
                <td>{member.taskLong}</td>
                <td className="docs-table__base">{member.baseShort}</td>
                <td className="docs-table__metric">{member.metricShort}</td>
                <td>
                  <span
                    className={`status-badge ${
                      member.status === "stable" ? "status-badge--stable" : "status-badge--beta"
                    }`}
                  >
                    {member.statusLabel}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="index-footnote">
        Not: Megazeka-SVG v1.2 (beta) hedefe ulaşılamadığı için açıkça belgelenen deneysel sınırdır.
        Ek olarak <a href="#asistan" className="inline-action">Megazeka-Asistan</a>, Sayı ve Dikte
        uzmanlarını Whisper ve Gemma 4 ile yerel bir sesli zincirde birleştirir.
      </p>
    </section>
  );
}
