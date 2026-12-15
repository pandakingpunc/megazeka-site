import type { CSSProperties, ReactNode } from "react";
import type { FamilyMember } from "@/data/family";
import { ArrowLink, SevenStar } from "./primitives";
import { cn } from "@/utils/cn";

/** Local design tokens for a model chapter (light paper or night ink). */
export function chapterVars(member: FamilyMember): CSSProperties {
  const dark = member.theme === "dark";
  const accent = dark && member.accentDark ? member.accentDark : member.accent;

  return {
    "--bg": member.tint,
    "--fg": dark ? "#F1EBDD" : "#16130F",
    "--muted": dark ? "rgba(241,235,221,.66)" : "rgba(22,19,15,.66)",
    "--line": dark ? "rgba(241,235,221,.18)" : "rgba(22,19,15,.16)",
    "--accent": accent,
    "--panel-bg": dark ? "#F1EBDD" : "#16130F",
    "--panel-fg": dark ? "#16130F" : "#F1EBDD",
    "--panel-muted": dark ? "rgba(22,19,15,.64)" : "rgba(241,235,221,.64)",
    "--panel-line": dark ? "rgba(22,19,15,.18)" : "rgba(241,235,221,.2)",
  } as CSSProperties;
}

export function ChapterHeader({ member }: { member: FamilyMember }) {
  const longVersion = member.version.length > 5;

  return (
    <header className="chapter__head">
      <div className="chapter__meta ">
        <div className="chapter__meta-left">
          <span className="chapter__no">{member.no}</span>
          <span className="chapter__of">/ 07</span>
          <span className="chapter__kind">Uzman dosyası</span>
        </div>
        <div className="chapter__meta-right">
          <span className="chapter__task">{member.taskLong}</span>
          <span className="chapter__meta-dot" aria-hidden="true">
            ·
          </span>
          <span className="chapter__meta-version">Sürüm {member.version}</span>
        </div>
      </div>

      <div className="chapter__title-wrap ">
        <h2
          id={`${member.id}-baslik`}
          className="chapter__title"
          aria-label={member.displayName}
        >
          {member.showPrefix && (
            <span className="chapter__prefix" aria-hidden="true">
              Megazeka
            </span>
          )}
          <span className="chapter__name" aria-hidden="true">
            {member.titleName}
          </span>
        </h2>

        <div className="chapter__seal" aria-hidden="true">
          <SevenStar className="chapter__seal-star" />
          <span className="chapter__seal-label">sürüm</span>
          <span
            className={cn(
              "chapter__seal-value",
              longVersion && "chapter__seal-value--long"
            )}
          >
            {member.version}
          </span>
        </div>
      </div>
    </header>
  );
}

export function ChapterLead({
  tagline,
  children,
}: {
  tagline: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="chapter__lead ">
      <p className="chapter__tagline">{tagline}</p>
      <div className="chapter__copy">{children}</div>
    </div>
  );
}

export function ModuleLabel({
  children,
  aside,
}: {
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="module-label">
      <span className="module-label__text">{children}</span>
      <span className="module-label__rule" aria-hidden="true" />
      {aside ? <span className="module-label__aside">{aside}</span> : null}
    </div>
  );
}

/** Inverted paper/ink panel. All inner tokens flip automatically. */
export function Panel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("panel ", className)}>{children}</div>;
}

/**
 * Editorial data table. The first cell of each row is a row header;
 * numeric values to the right. `highlight` lists columns (by index)
 * that carry the headline result.
 */
export function DataTable({
  caption,
  head,
  rows,
  highlight = [],
  className,
}: {
  caption: string;
  head: ReactNode[];
  rows: ReactNode[][];
  highlight?: number[];
  className?: string;
}) {
  return (
    <div className={cn("table-wrap", className)}>
      <table className="data-table" role="table">
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup">
          <tr role="row">
            {head.map((cell, index) => (
              <th
                key={index}
                role="columnheader"
                scope="col"
                className={cn(
                  index > 0 && "num",
                  highlight.includes(index) && "is-win"
                )}
              >
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} role="row">
              {row.map((cell, cellIndex) =>
                cellIndex === 0 ? (
                  <th key={cellIndex} role="rowheader" scope="row">
                    {cell}
                  </th>
                ) : (
                  <td
                    key={cellIndex}
                    role="cell"
                    className={cn(
                      "num",
                      highlight.includes(cellIndex) && "is-win"
                    )}
                  >
                    {/* On narrow screens this label replaces the table
                        head, which is visually hidden there. */}
                    <span className="td-label" aria-hidden="true">
                      {typeof head[cellIndex] === "string" ? head[cellIndex] : ""}
                    </span>
                    <span className="td-value">{cell}</span>
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function FactList({ items }: { items: [ReactNode, ReactNode][] }) {
  return (
    <dl className="fact-list">
      {items.map(([term, value], index) => (
        <div className="fact" key={index}>
          <dt>{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function NoteBlock({
  title,
  items,
  children,
}: {
  title: string;
  items?: ReactNode[];
  children?: ReactNode;
}) {
  return (
    <section className="note-block">
      <h3 className="note-block__title">{title}</h3>
      {items ? (
        <ul className="note-list">
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      ) : (
        <div className="note-block__body">{children}</div>
      )}
    </section>
  );
}

export function LinkRow({ links }: { links: { label: string; href: string }[] }) {
  return (
    <ul className="link-row">
      {links.map((link) => (
        <li key={link.href}>
          <ArrowLink href={link.href}>{link.label}</ArrowLink>
        </li>
      ))}
    </ul>
  );
}

export function ChapterFoot({ children }: { children: ReactNode }) {
  return (
    <footer className="chapter__foot grid gap-x-10 gap-y-10 lg:grid-cols-12">
      {children}
    </footer>
  );
}
