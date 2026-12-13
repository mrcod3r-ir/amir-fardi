import { management, managementAchievements, pick, type Locale } from "@content/site";
import { Reveal } from "@/components/Reveal";
import { Icon, SectionHeading } from "@/components/ui";

export function Management({ locale }: { locale: Locale }) {
  return (
    <section className="section" id="management">
      <div className="container-x">
        <SectionHeading
          eyebrow={pick(management.eyebrow, locale)}
          title={pick(management.title, locale)}
          locale={locale}
          sub={pick(management.intro, locale)}
        />
        <Reveal style={{ marginTop: 26 }}>
          <div className="role-card" style={{ marginBottom: 24 }}>
            <Icon name="star" className="ic" />
            <div>
              <h4>{pick(management.roleTitle, locale)}</h4>
              <p>{pick(management.roleLine, locale)}</p>
            </div>
          </div>
          <h3 className="font-display" style={{ fontSize: "1.2rem", color: "var(--c-gold)", margin: "0 0 4px" }}>
            {pick(management.achHead, locale)}
          </h3>
          <p className="h-sub" style={{ marginTop: 0 }}>
            {pick(management.achSub, locale)}
          </p>
          <div className="ach-grid" style={{ marginTop: 20 }}>
            {managementAchievements.map((a, i) => (
              <div className="ach" key={i}>
                <h4>{pick(a.title, locale)}</h4>
                <p>{pick(a.desc, locale)}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
