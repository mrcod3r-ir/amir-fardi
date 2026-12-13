import { education, educationCards, pick, type Locale } from "@content/site";
import { Reveal } from "@/components/Reveal";
import { Icon, SectionHeading } from "@/components/ui";

export function Education({ locale }: { locale: Locale }) {
  return (
    <section className="section" id="education" style={{ background: "var(--c-bg2)" }}>
      <div className="container-x">
        <SectionHeading eyebrow={pick(education.eyebrow, locale)} title={pick(education.title, locale)} locale={locale} />
        <Reveal style={{ marginTop: 30 }}>
          <div className="cards">
            {educationCards.map((c, i) => (
              <div className="card" key={i}>
                <Icon name={c.icon} className="ic" />
                <h4>{pick(c.title, locale)}</h4>
                <div className="tl-place" style={{ marginBottom: 6 }}>
                  {pick(c.place, locale)}
                </div>
                <span className="badge" style={{ margin: "0 0 10px" }}>
                  {pick(c.year, locale)}
                </span>
                <p>{pick(c.desc, locale)}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
