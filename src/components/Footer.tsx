import { AUTHOR, FAMILY, NAV_ITEMS } from "@/data/family";
import { ArrowUpRightIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="docs-footer">
      <div className="docs-footer__grid">
        <div>
          <p className="docs-footer__motto">Küçük olsun. İşini iyi yapsın.</p>
          <p className="docs-footer__meta">
            <strong>{AUTHOR.name}</strong> ·{" "}
            <a href={AUTHOR.github} target="_blank" rel="noopener noreferrer">
              {AUTHOR.handle}
            </a>{" "}
            ·{" "}
            <a href={AUTHOR.orcidUrl} target="_blank" rel="noopener noreferrer">
              ORCID {AUTHOR.orcid}
            </a>
          </p>
          <p className="docs-footer__meta">
            Yerelde eğitildi; ağırlıkları indirdiğinizde çevrimdışı çalışır. Ücretli yapay zekâ
            API’si kullanmaz. Site kodu MIT; model ağırlıkları ve veri kümeleri kendi lisanslarında.
          </p>
        </div>

        <nav aria-label="Altbilgi bölümleri">
          <p className="docs-footer__col-title">Bölümler</p>
          <ul className="docs-footer__links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
            <li>
              <a href={AUTHOR.github} target="_blank" rel="noopener noreferrer">
                GitHub <ArrowUpRightIcon size={11} />
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-label="Altbilgi uzman dosyaları">
          <p className="docs-footer__col-title">Uzmanlar</p>
          <ul className="docs-footer__links">
            {FAMILY.map((member) => (
              <li key={member.id}>
                <a href={`#${member.id}`}>
                  {member.no} · {member.displayName} ({member.version})
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="docs-footer__bottom">
        <span>Mega Zeka · Türkçe küçük modeller ailesi</span>
        <a href="#top" className="inline-action inline-action--muted">
          Başa dön ↑
        </a>
      </div>
    </footer>
  );
}
