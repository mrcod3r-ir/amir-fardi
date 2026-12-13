import { contactSection, contactFields, pick, type Locale } from "@content/site";
import { Reveal } from "@/components/Reveal";
import { Icon, SectionHeading } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";

export function Contact({ locale }: { locale: Locale }) {
  return (
    <section className="section" id="contact" style={{ background: "var(--c-bg2)" }}>
      <div className="container-x">
        <SectionHeading
          eyebrow={pick(contactSection.eyebrow, locale)}
          title={pick(contactSection.title, locale)}
          locale={locale}
          sub={pick(contactSection.intro, locale)}
        />
        <Reveal style={{ marginTop: 34 }}>
          <div className="contact-grid">
            <div>
              {contactFields.map((f, i) => {
                const val = pick(f.v, locale);
                const tbd = val.indexOf("[") === 0;
                return (
                  <div className="field" key={i}>
                    <Icon name={f.icon} className="ic" />
                    <div>
                      <div className="k">{pick(f.k, locale)}</div>
                      <div className={`v ${tbd ? "tbd" : ""}`}>{val}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            <ContactForm locale={locale} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
