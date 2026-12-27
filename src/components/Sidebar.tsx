import { AUTHOR, FAMILY } from "@/data/family";

export function Sidebar({
  activeId,
  open,
  onClose,
}: {
  activeId: string;
  open: boolean;
  onClose: () => void;
}) {
  const handleLinkClick = () => {
    onClose();
  };

  return (
    <>
      {open ? <div className="sidebar-scrim" onClick={onClose} aria-hidden="true" /> : null}

      <aside
        id="docs-sidebar"
        className={`sidebar${open ? " is-open" : ""}`}
        aria-label="Dokümantasyon dizini"
      >
        <nav className="sidebar__nav">
          <div className="sidebar__group">
            <p className="sidebar__group-title">Başlangıç</p>
            <a
              href="#top"
              className="sidebar__link"
              aria-current={activeId === "top" ? "location" : undefined}
              onClick={handleLinkClick}
            >
              Genel Bakış
            </a>
            <a
              href="#aile"
              className="sidebar__link"
              aria-current={activeId === "aile" ? "location" : undefined}
              onClick={handleLinkClick}
            >
              Aile Fihristi
            </a>
          </div>

          <div className="sidebar__group">
            <p className="sidebar__group-title">Uzmanlar</p>
            {FAMILY.map((member) => (
              <a
                key={member.id}
                href={`#${member.id}`}
                className="sidebar__link"
                aria-current={activeId === member.id ? "location" : undefined}
                onClick={handleLinkClick}
              >
                <span className="sidebar__no" aria-hidden="true">
                  {member.no}
                </span>
                <span>{member.shortName}</span>
              </a>
            ))}
          </div>

          <div className="sidebar__group">
            <p className="sidebar__group-title">Uygulama</p>
            <a
              href="#asistan"
              className="sidebar__link"
              aria-current={activeId === "asistan" ? "location" : undefined}
              onClick={handleLinkClick}
            >
              Megazeka-Asistan
            </a>
          </div>

          <div className="sidebar__group">
            <p className="sidebar__group-title">Yöntem</p>
            <a
              href="#yontem"
              className="sidebar__link"
              aria-current={activeId === "yontem" ? "location" : undefined}
              onClick={handleLinkClick}
            >
              Ölçüm ve Kanıt
            </a>
            <a
              href="#limitler"
              className="sidebar__link"
              aria-current={activeId === "limitler" ? "location" : undefined}
              onClick={handleLinkClick}
            >
              Limitler &amp; Başarısız Deneyler
            </a>
          </div>
        </nav>

        <div className="sidebar__footer">
          <p>Geliştirici: {AUTHOR.name}</p>
          <p>Donanım: RTX 4060 8 GB / Colab Pro L4 &amp; A100</p>
        </div>
      </aside>
    </>
  );
}
