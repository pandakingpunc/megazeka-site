import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/utils/cn";

type IconProps = { className?: string };

export function ArrowUpRight({ className }: IconProps) {
  return (
    <svg
      className={cn("icon-arrow", className)}
      viewBox="0 0 16 16"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M3.5 12.5 12 4M5.25 3.75H12.25V10.75"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowDown({ className }: IconProps) {
  return (
    <svg
      className={cn("icon-arrow", className)}
      viewBox="0 0 16 16"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M8 2.5v11M3.75 9.25 8 13.5l4.25-4.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowRight({ className }: IconProps) {
  return (
    <svg
      className={cn("icon-arrow icon-arrow--right", className)}
      viewBox="0 0 20 16"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M1.5 8h17M12.25 1.75 18.5 8l-6.25 6.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Seven tapered petals: a small star that doubles as the family's "7" mark.
export function SevenStar({ className }: IconProps) {
  const rays = Array.from({ length: 7 }, (_, index) => index * (360 / 7));
  return (
    <svg
      className={cn("seven-star", className)}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
    >
      <g transform="translate(50 50)">
        {rays.map((angle) => (
          <path
            key={angle}
            d="M0 4 C3.4 -9 4.6 -32 0 -45 C-4.6 -32 -3.4 -9 0 4Z"
            transform={`rotate(${angle})`}
          />
        ))}
      </g>
    </svg>
  );
}

/** A plain text link with a drawn arrow; external links open in a new tab. */
export function ArrowLink({
  href,
  children,
  className,
  direction = "auto",
}: {
  href: string;
  children: ReactNode;
  className?: string;
  direction?: "auto" | "down";
}) {
  const external = href.startsWith("http");
  const showDown = direction === "down" && !external;
  return (
    <a
      className={cn("tlink", className)}
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span>{children}</span>
      {showDown ? <ArrowDown /> : <ArrowUpRight />}
    </a>
  );
}

export function Fraction({
  num,
  den,
  label,
}: {
  num: string;
  den: string;
  label: string;
}) {
  return (
    <span className="frac" role="math" aria-label={label}>
      <span className="frac__num" aria-hidden="true">
        {num}
      </span>
      <span className="frac__den" aria-hidden="true">
        {den}
      </span>
    </span>
  );
}

export const styleVars = (vars: Record<string, string | number>) =>
  vars as CSSProperties;
