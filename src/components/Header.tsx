import { useEffect, useState } from "react";
import { AUTHOR, NAV_ITEMS } from "@/data/family";
import { ArrowUpRight } from "./primitives";

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  // A calm scroll spy: the active section is whichever starts above a
  // reading line at roughly one third of the viewport.
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 10);

      const marker = window.scrollY + window.innerHeight * 0.32;
      let current = "";

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = id;
      }

      setActive(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (query.matches) setMenuOpen(false);
    };
    query.addEventListener("change", closeOnDesktop);
    return () => query.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        İçeriğe geç
      </a>

      <header className={`site-head${scrolled ? " is-scrolled" : ""}`}>
        <div className="shell site-head__inner">
          <a className="brand" href="#top" aria-label="Mega Zeka — sayfa başına dön">
            <span className="brand__mark" aria-hidden="true">
              mz
            </span>
            <span className="brand__text">
              <span className="brand__name">Mega Zeka</span>
              <span className="brand__sub">Türkçe küçük modeller</span>
            </span>
          </a>

          <nav className="desk-nav" aria-label="Sayfa bölümleri">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                className="nav-link"
                href={`#${item.id}`}
                aria-current={active === item.id ? "location" : undefined}
              >
                {item.label}
              </a>
            ))}
            <a
              className="nav-link nav-link--ext"
              href={AUTHOR.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
              <ArrowUpRight />
            </a>
          </nav>

          <button
            type="button"
            className="menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobil-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="menu-btn__label">{menuOpen ? "Kapat" : "Menü"}</span>
            <span className="menu-btn__icon" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      {menuOpen && (
        <div id="mobil-menu" className="mobile-menu">
          <nav className="shell mobile-menu__nav" aria-label="Mobil menü">
            <p className="mobile-menu__eyebrow">Bölümler</p>
            {NAV_ITEMS.map((item, index) => (
              <a
                key={item.id}
                className="mobile-menu__link"
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
              >
                <span className="mobile-menu__no" aria-hidden="true">
                  0{index + 1}
                </span>
                <span>{item.label}</span>
                <ArrowUpRight />
              </a>
            ))}
            <a
              className="mobile-menu__link mobile-menu__link--ext"
              href={AUTHOR.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              <span className="mobile-menu__no" aria-hidden="true">
                05
              </span>
              <span>GitHub</span>
              <ArrowUpRight />
            </a>
          </nav>
          <div className="shell mobile-menu__foot">
            <p>Yerelde eğitildi, çevrimdışı çalışır.</p>
            <p className="mono-label">Türkçe için küçük modeller ailesi</p>
          </div>
        </div>
      )}
    </>
  );
}
