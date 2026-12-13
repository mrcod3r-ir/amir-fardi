"use client";

import { useLang } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { About } from "@/components/About";
import { Education } from "@/components/Education";
import { Timeline } from "@/components/Timeline";
import { Management } from "@/components/Management";
import { Skills } from "@/components/Skills";
import { Honors } from "@/components/Honors";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/ui";
import { art, artTimeline, sport, sportTimeline, honors, honorsSection, pick } from "@content/site";

/** The whole site is a single page. Language is chosen client-side (one URL). */
export function Home() {
  const { lang } = useLang();

  return (
    <>
      <Navbar />
      <Hero locale={lang} />
      <Stats locale={lang} />
      <About locale={lang} />
      <Education locale={lang} />

      <Timeline
        locale={lang}
        id="art"
        eyebrow={pick(art.eyebrow, lang)}
        title={pick(art.title, lang)}
        items={artTimeline}
      />
      <Timeline
        locale={lang}
        id="sport"
        eyebrow={pick(sport.eyebrow, lang)}
        title={pick(sport.title, lang)}
        items={sportTimeline}
        bg="var(--c-bg2)"
      />

      <Management locale={lang} />
      <Skills locale={lang} />

      <section className="section" id="honors" style={{ background: "var(--c-bg2)" }}>
        <div className="container-x">
          <SectionHeading
            eyebrow={pick(honorsSection.eyebrow, lang)}
            title={pick(honorsSection.title, lang)}
            locale={lang}
            sub={pick(honorsSection.intro, lang)}
          />
          <Reveal style={{ marginTop: 30 }}>
            <Honors locale={lang} items={honors} />
          </Reveal>
        </div>
      </section>

      <Contact locale={lang} />
      <Footer locale={lang} />
    </>
  );
}
