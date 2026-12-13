"use client";

import { useEffect, useState } from "react";
import { nav, site, locales, pick } from "@content/site";
import { useLang } from "@/components/LanguageProvider";

const LINKS: { key: keyof typeof nav; href: string }[] = [
  { key: "about", href: "#about" },
  { key: "art", href: "#art" },
  { key: "management", href: "#management" },
  { key: "skills", href: "#skills" },
  { key: "honors", href: "#honors" },
  { key: "contact", href: "#contact" },
];

export function Navbar() {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const toggleTheme = () => {
    const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    localStorage.setItem("theme", next);
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", next === "dark" ? "#0a0d12" : "#f1ead7");
    setDark(next === "dark");
  };

  return (
    <>
      <header className={`nav ${scrolled ? "scrolled" : ""}`}>
        <div className="container-x nav-inner">
          <a className="brand" href="#top" aria-label={pick(site.name, lang)}>
            <svg className="brand-mark" viewBox="0 0 40 40" fill="none" aria-hidden="true">
              <polygon points="20,2 33,7 38,20 33,33 20,38 7,33 2,20 7,7" stroke="currentColor" strokeWidth="1.6" />
              <polygon points="20,9 28,12 31,20 28,28 20,31 12,28 9,20 12,12" fill="currentColor" opacity="0.55" />
              <circle cx="20" cy="20" r="3" fill="var(--c-bg)" />
            </svg>
            <span>
              <span className="brand-name">{pick(site.name, lang)}</span>
              <br />
              <span className="brand-sub">{pick(site.brandSub, lang)}</span>
            </span>
          </a>

          <nav className="nav-links">
            {LINKS.map((it) => (
              <a key={it.key} className="nav-link" href={it.href}>
                {pick(nav[it.key], lang)}
              </a>
            ))}
          </nav>

          <div className="toolset">
            <div className="lang-switch">
              {locales.map((l) => (
                <button
                  key={l}
                  type="button"
                  className={l === lang ? "on" : ""}
                  onClick={() => setLang(l)}
                  aria-label={l === "en" ? "English" : l === "fa" ? "فارسی" : "中文"}
                  aria-pressed={l === lang}
                >
                  {l === "en" ? "EN" : l === "fa" ? "فا" : "中"}
                </button>
              ))}
            </div>
            <button className="icon-btn" type="button" aria-label="Toggle theme" onClick={toggleTheme}>
              {dark ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" strokeLinejoin="round" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="4.2" />
                  <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M19.4 4.6l-1.8 1.8M6.4 17.6l-1.8 1.8" strokeLinecap="round" />
                </svg>
              )}
            </button>
            <button className="icon-btn burger" type="button" aria-label="Menu" onClick={() => setOpen(true)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div className={`scrim ${open ? "open" : ""}`} onClick={() => setOpen(false)} />
      <aside className={`mobile-menu ${open ? "open" : ""}`}>
        {LINKS.map((it) => (
          <a key={it.key} href={it.href} onClick={() => setOpen(false)}>
            {pick(nav[it.key], lang)}
          </a>
        ))}
      </aside>
    </>
  );
}
