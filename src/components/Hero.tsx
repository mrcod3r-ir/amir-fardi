import Link from "next/link";
import { hero, ui, pick, type Locale } from "@content/site";
import { OctagonRing } from "@/components/ui";

export function Hero({ locale }: { locale: Locale }) {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" />
      <div className="hero-veil" />
      <OctagonRing variant="r1" />
      <OctagonRing variant="r2" />

      <div className="container-x hero-content">
        <div className="hero-grid">
          <span className="eyebrow hero-eyebrow">{pick(hero.eyebrow, locale)}</span>
          <h1 className="hero-name font-display">{pick(hero.name, locale)}</h1>
          <div className="hero-role">{pick(hero.role, locale)}</div>
          <p className="hero-tagline">{pick(hero.tagline, locale)}</p>
          <div className="hero-meta">
            <span>
              <span className="dot" /> {pick(hero.location, locale)}
            </span>
            <span>
              <span className="dot" /> {pick(hero.since, locale)}
            </span>
            <span>
              <span className="dot" /> {pick(hero.focus, locale)}
            </span>
          </div>
          <div className="hero-cta">
            <Link className="btn btn-primary" href="#about">
              {pick(ui.viewProfile, locale)}
            </Link>
            <Link className="btn btn-ghost" href="#contact">
              {pick(ui.getInTouch, locale)}
            </Link>
          </div>
        </div>
      </div>

      <div className="pulse-wrap">
        <div className="pulse">
          <span />
          <span />
          <span />
        </div>
        <span className="pulse-label">{pick(hero.beat, locale)}</span>
      </div>

      <div className="scroll-cue">
        <a href="#about">
          <span>{pick(hero.scroll, locale)}</span>
          <span className="mouse" />
        </a>
      </div>
    </section>
  );
}
