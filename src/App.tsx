import { useEffect, useState } from "react";
import { FAMILY } from "@/data/family";
import { Assistant } from "./components/Assistant";
import { Chapters } from "./components/Chapters";
import { FamilyIndex } from "./components/FamilyIndex";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Method } from "./components/Method";
import { SearchDialog } from "./components/SearchDialog";
import { Sidebar } from "./components/Sidebar";

const WATCH_IDS = [
  "top",
  "aile",
  ...FAMILY.map((m) => m.id),
  "asistan",
  "yontem",
  "limitler",
];

function mapTopNav(activeId: string): string {
  if (activeId === "top" || activeId === "aile") return "aile";
  if (activeId === "asistan") return "asistan";
  if (activeId === "yontem" || activeId === "limitler") return "yontem";
  return "uzmanlar";
}

export default function App() {
  const [activeId, setActiveId] = useState<string>("top");
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      if (window.scrollY < 48) {
        setActiveId("top");
        return;
      }

      const marker = window.scrollY + 140;
      let current = "top";

      for (const id of WATCH_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = id;
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (
        e.key === "/" &&
        !searchOpen &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen]);

  return (
    <>
      <Header
        activeTop={mapTopNav(activeId)}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <div className="docs-layout">
        <Sidebar
          activeId={activeId}
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
        />

        <main id="main" className="docs-main">
          <div className="docs-container">
            <Hero />
            <FamilyIndex />
            <Chapters />
            <Assistant />
            <Method />
            <Footer />
          </div>
        </main>
      </div>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
