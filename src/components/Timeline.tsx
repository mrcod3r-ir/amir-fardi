import { pick, type Locale, type Localized } from "@content/site";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/ui";

export type TimelineItem = {
  year: Localized;
  title: Localized;
  place: Localized;
  desc: Localized;
};

export function Timeline({
  locale,
  id,
  eyebrow,
  title,
  items,
  bg,
}: {
  locale: Locale;
  id: string;
  eyebrow: string;
  title: string;
  items: TimelineItem[];
  bg?: string;
}) {
  return (
    <section className="section" id={id} style={bg ? { background: bg } : undefined}>
      <div className="container-x">
        <SectionHeading eyebrow={eyebrow} title={title} locale={locale} />
        <Reveal style={{ marginTop: 30 }}>
          <div className="timeline">
            {items.map((it, i) => (
              <div className="tl-item" key={i}>
                <span className="tl-year">{pick(it.year, locale)}</span>
                <div className="tl-title">{pick(it.title, locale)}</div>
                <div className="tl-place">{pick(it.place, locale)}</div>
                <p className="tl-desc">{pick(it.desc, locale)}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
