import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { researchHref, type ResearchEntry } from "../content/research";

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="text-link" href={href}>{children}<span aria-hidden="true">→</span></a>;
}

export function PageIntro({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <header className="page-intro">
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
      <p className="lede">{children}</p>
    </header>
  );
}

export function EditorialSection({ title, children }: { title: string; children: ReactNode }) {
  return <section className="editorial-section"><h2>{title}</h2><div>{children}</div></section>;
}

export function ResearchIndex({ entries, compact = false, artwork }: {
  entries: readonly ResearchEntry[];
  compact?: boolean;
  artwork?: Partial<Record<string, StaticImageData>>;
}) {
  return (
    <ul className={artwork ? "research-index research-gallery" : "research-index"}>
      {entries.map((entry) => {
        const cover = artwork?.[entry.slug];
        return (
          <li key={entry.slug} data-illustrated={cover ? true : undefined}>
            {cover && <Image className="research-cover" src={cover} alt="" unoptimized />}
            <div className="research-entry">
              <p className="eyebrow">{entry.kind}</p>
              <h3><a href={researchHref(entry)}>{entry.title}<span aria-hidden="true">→</span></a></h3>
              <p>{entry.abstract}</p>
              {!compact && <p className="research-themes">{entry.themes.join(" · ")}</p>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
