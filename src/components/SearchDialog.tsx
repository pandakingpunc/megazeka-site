import { useEffect, useMemo, useRef, useState } from "react";
import { SEARCH_INDEX } from "@/data/family";
import { CloseIcon, SearchIcon } from "./Icons";

export function SearchDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr-TR");
    if (!q) return SEARCH_INDEX;
    return SEARCH_INDEX.filter(
      (entry) =>
        entry.title.toLocaleLowerCase("tr-TR").includes(q) ||
        entry.subtitle.toLocaleLowerCase("tr-TR").includes(q) ||
        entry.keywords.toLocaleLowerCase("tr-TR").includes(q)
    );
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="search-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Dokümantasyonda ara"
      onClick={onClose}
    >
      <div className="search-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="search-dialog__input-row">
          <SearchIcon size={15} />
          <input
            ref={inputRef}
            type="search"
            className="search-dialog__input"
            placeholder="Model, görev veya metrik ara (ör. karar, kesir, dikte, ECE, WER)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Arama terimi"
          />
          <button
            type="button"
            className="mobile-menu-btn"
            style={{ display: "inline-flex" }}
            aria-label="Aramayı kapat"
            onClick={onClose}
          >
            <CloseIcon size={14} />
          </button>
        </div>

        {results.length > 0 ? (
          <ul className="search-dialog__list">
            {results.map((item) => (
              <li className="search-dialog__item" key={item.id}>
                <a href={item.href} onClick={onClose}>
                  <span className="search-dialog__group">{item.group}</span>
                  <span className="search-dialog__title">{item.title}</span>
                  <span className="search-dialog__sub">{item.subtitle}</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="search-dialog__empty">
            “{query}” için eşleşen uzman veya bölüm bulunamadı.
          </p>
        )}
      </div>
    </div>
  );
}
