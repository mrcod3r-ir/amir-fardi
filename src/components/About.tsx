import { about, roleCards, pick, type Locale } from "@content/site";
import { Reveal } from "@/components/Reveal";
import { Icon, SectionHeading } from "@/components/ui";

export function About({ locale }: { locale: Locale }) {
  return (
    <section className="section" id="about">
      <div className="container-x">
        <SectionHeading eyebrow={pick(about.eyebrow, locale)} title={pick(about.title, locale)} locale={locale} />
        <Reveal style={{ marginTop: 36 }}>
          <div className="about-grid">
            <div>
              <p className="h-sub" style={{ maxWidth: "none" }}>
                {pick(about.lead, locale)}
              </p>
              <div className="role-cards">
                {roleCards.map((r, i) => (
                  <div className="role-card" key={i}>
                    <Icon name={r.icon} className="ic" />
                    <div>
                      <h4>{pick(r.title, locale)}</h4>
                      <p>{pick(r.text, locale)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="portrait">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/portrait.jpg" alt="Morshed Amir Fardi performing with the zurkhaneh zarb" loading="lazy" />
              <div className="frame" />
              <div className="tag">{pick(about.portraitTag, locale)}</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
