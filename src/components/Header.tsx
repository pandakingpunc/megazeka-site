import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { MODELS } from "../data/models";
import { cn } from "../utils/cn";

const SECTION_LABELS: Record<string, string> = {
  kapak: "Kapak · Monografi",
  fihrist: "Tablo 0 · Aile Dökümü",
  ...Object.fromEntries(MODELS.map((m) => [m.id, `${m.index} / 07 · ${m.name}`])),
  "megazeka-asistan": "Ek · Megazeka-Asistan",
  kunye: "Yöntem & Künye",
};

const NAV_ITEMS = [
  { href: "#fihrist", label: "Fihrist" },
  { href: "#megazeka", label: "Levhalar" },
  { href: "#megazeka-asistan", label: "Asistan" },
  { href: "#kunye", label: "Künye" },
];

export function Header() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState("kapak");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = Object.keys(SECTION_LABELS);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur-[2px] border-b border-rule">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 h-12 flex items-center justify-between gap-4">
        {/* Left: Monograph mark */}
        <a
          href="#kapak"
          className="flex items-center gap-2.5 group shrink-0"
          aria-label="Mega Zeka — başa dön"
        >
          <span className="inline-flex items-center justify-center w-5 h-5 border border-ink relative">
            <span className="w-1.5 h-1.5 rounded-full bg-vermilion transition-transform duration-300 group-hover:scale-125" />
          </span>
          <span className="font-serif text-[1.05rem] tracking-[-0.01em] font-medium text-ink">
            Mega Zeka
          </span>
          <span className="hidden sm:inline font-mono text-[0.66rem] tracking-[0.1em] uppercase text-ink-muted border-l border-rule pl-2.5">
            Cilt I
          </span>
        </a>

        {/* Center: Live running folio indicator */}
        <div className="hidden md:flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.04em] text-ink-muted truncate">
          <span className="w-1.5 h-1.5 rounded-full bg-vermilion/80 shrink-0" />
          <span className="truncate">{SECTION_LABELS[activeId] ?? "Kapak · Monografi"}</span>
        </div>

        {/* Right: Minimal navigation */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Ana gezinme">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[0.7rem] tracking-[0.08em] uppercase text-ink-soft hover:text-vermilion transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center w-8 h-8 border border-rule text-ink hover:border-ink transition-colors"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
        >
          {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Hairline vermilion reading progress rule */}
      <div className="h-[1.5px] w-full bg-transparent relative overflow-hidden">
        <div
          className="h-full bg-vermilion origin-left transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Mobile index drawer */}
      <div
        className={cn(
          "md:hidden border-b border-ink bg-paper overflow-hidden transition-all duration-300",
          menuOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0 border-b-0"
        )}
      >
        <div className="px-5 py-5 space-y-4">
          <div className="flex flex-wrap gap-x-5 gap-y-2 border-b border-rule pb-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-mono text-xs tracking-[0.08em] uppercase text-ink hover:text-vermilion"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-1.5">
            {MODELS.map((m) => (
              <a
                key={m.id}
                href={`#${m.id}`}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline justify-between py-1 text-sm border-b border-rule/50 last:border-b-0"
              >
                <span className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[0.68rem] text-ink-muted">{m.index}</span>
                  <span className="font-serif text-base text-ink">{m.name}</span>
                </span>
                <span className="font-mono text-[0.66rem] text-ink-muted">{m.version}</span>
              </a>
            ))}
            <a
              href="#megazeka-asistan"
              onClick={() => setMenuOpen(false)}
              className="flex items-baseline justify-between py-1 text-sm"
            >
              <span className="flex items-baseline gap-2.5">
                <span className="font-mono text-[0.68rem] text-vermilion">EK</span>
                <span className="font-serif text-base text-ink">Megazeka-Asistan</span>
              </span>
              <span className="font-mono text-[0.66rem] text-ink-muted">v0.1.0</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
