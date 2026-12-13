import { pick, type Locale } from "@content/site";
import type { CSSProperties } from "react";

/** Reusable server UI primitives (no client JS). */

const PATHS: Record<string, React.ReactNode> = {
  note: <><path d="M9 18V5l11-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="17" cy="16" r="3" /></>,
  drum: <><ellipse cx="12" cy="8" rx="7" ry="3" /><path d="M5 8v8c0 1.7 3.1 3 7 3s7-1.3 7-3V8" /><path d="M12 5V2M19 5l2-3M5 5L3 2" /></>,
  star: <path d="M12 2.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 18.6l1-5.8L3.5 8.7l5.9-.9z" />,
  book: <><path d="M4 19V5a2 2 0 0 1 2-2h13v15" /><path d="M6 17h13M4 19a2 2 0 0 1 2-2h13v4H6a2 2 0 0 1-2-2z" /></>,
  cert: <><rect x="4" y="3" width="16" height="13" rx="1.5" /><path d="M8 7h8M8 10h5" /><circle cx="12" cy="17.5" r="2.5" /><path d="M10 19.5l-1.5 3 3.5-1.5 3.5 1.5L14 19.5" /></>,
  trophy: <><path d="M7 4h10v5a5 5 0 0 1-10 0z" /><path d="M7 5H4v2a3 3 0 0 0 3 3M17 5h3v2a3 3 0 0 1-3 3" /><path d="M12 14v4M9 21h6M10 21v-2h4v2" /></>,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>,
  pin: <><path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
  phone: <path d="M5 4h3l1.5 4-2 1.5a12 12 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" /></>,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  external: <><path d="M14 4h6v6" /><path d="M20 4 10 14" /><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" /></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></>,
  chevron: <path d="M9 6l6 6-6 6" />,
  quote: <path d="M7 7h4v6c0 2-1 3-3 3M14 7h4v6c0 2-1 3-3 3" />,
};

export function Icon({ name, className = "", style }: { name: string; className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name] ?? PATHS.star}
    </svg>
  );
}

/** Decorative octagonal "gud" rings for the hero. */
export function OctagonRing({ variant }: { variant: "r1" | "r2" }) {
  return (
    <svg className={`octagon-ring ${variant}`} viewBox="0 0 200 200" fill="none" aria-hidden="true">
      {variant === "r1" ? (
        <>
          <polygon points="100,8 170,30 192,100 170,170 100,192 30,170 8,100 30,30" stroke="currentColor" strokeWidth="1" />
          <polygon points="100,28 152,48 172,100 152,152 100,172 48,152 28,100 48,48" stroke="currentColor" strokeWidth="0.7" opacity="0.7" />
        </>
      ) : (
        <polygon points="100,12 165,35 188,100 165,165 100,188 35,165 12,100 35,35" stroke="currentColor" strokeWidth="1" />
      )}
    </svg>
  );
}

/** Gold filigree divider with octagon diamonds. */
export function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <span className="o-dia" />
      <span className="o-dia b" />
      <span className="o-dia" />
    </div>
  );
}

type HeadingProps = { eyebrow: string; title: string; sub?: string; locale: Locale; id?: string };

export function SectionHeading({ eyebrow, title, sub, id }: HeadingProps) {
  return (
    <div id={id ? `${id}-head` : undefined}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="h-title font-display">{title}</h2>
      <Divider />
      {sub ? <p className="h-sub">{sub}</p> : null}
    </div>
  );
}

/** Small octagon bullet used in membership / interest lists. */
export function OctaBullet() {
  return <span className="o-dia" aria-hidden="true" style={{ marginTop: 7, flex: "none" }} />;
}

export { pick };
