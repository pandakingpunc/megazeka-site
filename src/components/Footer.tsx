import { AUTHOR, FAMILY, NAV_ITEMS } from "@/data/family";
import { ArrowDown, ArrowUpRight, SevenStar } from "./primitives";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="family-bar" aria-hidden="true">
        {FAMILY.map((member) => (
          <span key={member.id} style={{ background: member.accent }} />
        ))}
      </div>

      <div className="shell site-footer__inner">
        <div className="site-footer__top ">
          <p className="site-footer__eyebrow">
            Mega Zeka <span aria-hidden="true">·</span> Türkçe küçük modeller ailesi
          </p>
          <h2 className="site-footer__motto">
            Küçük olsun.{" "}
            <br />
            <em>İşini iyi yapsın.</em>
          </h2>
          <SevenStar className="site-footer__star" />
        </div>

        <div className="site-footer__grid grid gap-x-8 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="site-footer__label">Yapan</p>
            <p className="site-footer__author">{AUTHOR.name}</p>
            <p className="site-footer__author-meta">
              <a
                className="inline-link"
                href={AUTHOR.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                {AUTHOR.handle}
              </a>
              <span aria-hidden="true"> · </span>
              <a
                className="inline-link"
                href={AUTHOR.orcidUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                ORCID {AUTHOR.orcid}
              </a>
            </p>
          </div>

          <nav className="lg:col-span-2" aria-label="Site bölümleri">
            <p className="site-footer__label">Bölümler</p>
            <ul className="site-footer__links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
              <li>
                <a href={AUTHOR.github} target="_blank" rel="noopener noreferrer">
                  GitHub <ArrowUpRight />
                </a>
              </li>
            </ul>
          </nav>

          <nav className="lg:col-span-3" aria-label="Uzman dosyaları">
            <p className="site-footer__label">Uzmanlar</p>
            <ul className="site-footer__links site-footer__links--models">
              {FAMILY.map((member) => (
                <li key={member.id}>
                  <a href={`#${member.id}`}>
                    <span
                      className="site-footer__link-dot"
                      style={{ background: member.accent }}
                      aria-hidden="true"
                    />
                    <span className="site-footer__link-no">{member.no}</span>
                    {member.displayName}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="site-footer__label">Künye</p>
            <p className="site-footer__note">
              Yerelde eğitildi; ağırlıkları indirdiğinizde çevrimdışı çalışır. Ücretli bir yapay
              zekâ API’si kullanmaz.
            </p>
            <p className="site-footer__note">
              Kod MIT. Veri ve modeller kendi lisanslarında; ayrıntılar uzman dosyalarında.
            </p>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>Mega Zeka · Türkçe küçük modeller ailesi</p>
          <a className="site-footer__toplink" href="#top">
            Başa dön
            <ArrowDown />
          </a>
        </div>
      </div>
    </footer>
  );
}
