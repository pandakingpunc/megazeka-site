import { AUTHOR, NAV_ITEMS } from "@/data/family";
import { CloseIcon, GitHubIcon, MenuIcon, SearchIcon } from "./Icons";

export function Header({
  activeTop,
  menuOpen,
  onToggleMenu,
  onOpenSearch,
}: {
  activeTop: string;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onOpenSearch: () => void;
}) {
  return (
    <>
      <a className="skip-link" href="#main">
        İçeriğe geç
      </a>

      <header className="topbar">
        <div className="topbar__brand-slot">
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? "Dizini kapat" : "Dizini aç"}
            aria-expanded={menuOpen}
            aria-controls="docs-sidebar"
            onClick={onToggleMenu}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>

          <a className="brand-link" href="#top" aria-label="Mega Zeka — sayfa başına dön">
            <span className="brand-link__row">
              <span className="brand-link__name">Mega Zeka</span>
              <span className="brand-link__dot" aria-hidden="true" />
            </span>
            <span className="brand-link__sub">v5 · {AUTHOR.name}</span>
          </a>
        </div>

        <div className="topbar__main">
          <nav className="topbar__nav" aria-label="Ana bölümler">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="topbar__nav-link"
                aria-current={activeTop === item.id ? "location" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="topbar__tools">
            <button
              type="button"
              className="search-trigger"
              onClick={onOpenSearch}
              aria-label="Dokümantasyonda ara (Ctrl+K)"
            >
              <span className="search-trigger__left">
                <SearchIcon />
                <span className="search-trigger__text">Dokümantasyonda ara...</span>
              </span>
              <kbd className="search-trigger__kbd">Ctrl K</kbd>
            </button>

            <a
              className="btn btn--outline btn--github-top"
              href={AUTHOR.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon />
              <span>GitHub deposu</span>
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
