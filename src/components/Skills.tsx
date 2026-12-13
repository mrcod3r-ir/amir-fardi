"use client";

import { useEffect, useRef } from "react";
import { skills, skillGroups, pick, type Locale } from "@content/site";
import { Icon, SectionHeading } from "@/components/ui";

export function Skills({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const run = () => {
      c.querySelectorAll<HTMLElement>(".skill-fill").forEach((el) => {
        el.style.width = (el.getAttribute("data-level") || "0") + "%";
      });
    };
    if (typeof IntersectionObserver === "undefined") {
      run();
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            run();
            io.disconnect();
          }
        }),
      { threshold: 0.25 }
    );
    io.observe(c);
    return () => io.disconnect();
  }, []);

  return (
    <section className="section" id="skills" style={{ background: "var(--c-bg2)" }}>
      <div className="container-x">
        <SectionHeading eyebrow={pick(skills.eyebrow, locale)} title={pick(skills.title, locale)} locale={locale} />
        <div className="skill-groups" ref={ref} style={{ marginTop: 30 }}>
          {skillGroups.map((g, i) => (
            <div className="skill-group" key={i}>
              <h4>
                <Icon name="star" style={{ width: 18, height: 18 }} /> {pick(g.title, locale)}
              </h4>
              {g.items.map((it, j) => (
                <div className="skill-item" key={j}>
                  <div className="skill-row">
                    <span>{pick(it.name, locale)}</span>
                    <span style={{ color: "var(--c-muted)" }}>{it.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <div className="skill-fill" data-level={it.level} />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
