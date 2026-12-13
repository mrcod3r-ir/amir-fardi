"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { defaultLocale, isLocale, type Locale } from "@content/site";

type LangCtx = { lang: Locale; setLang: (l: Locale) => void; ready: boolean };

const Ctx = createContext<LangCtx>({ lang: defaultLocale, setLang: () => {}, ready: false });

/** Browser-side locale detection: saved choice → navigator.language → timezone → default. */
function detect(): Locale {
  if (typeof navigator === "undefined") return defaultLocale;
  try {
    const nav = (navigator.language || "").toLowerCase();
    if (nav.startsWith("fa")) return "fa";
    if (nav.startsWith("zh")) return "zh";
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (/Tehran|Iran/i.test(tz)) return "fa";
    if (/Shanghai|Beijing|Chongqing|Harbin|Urumqi|Hong_Kong|Taipei|Macau/i.test(tz)) return "zh";
  } catch {}
  return defaultLocale;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Locale>(defaultLocale);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = typeof localStorage !== "undefined" ? localStorage.getItem("lang") : null;
    const l = saved && isLocale(saved) ? (saved as Locale) : detect();
    setLangState(l);
    setReady(true);
  }, []);

  const setLang = (l: Locale) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };

  // keep <html lang dir> in sync with the chosen language
  useEffect(() => {
    if (!ready) return;
    const el = document.documentElement;
    el.lang = lang;
    el.dir = lang === "fa" ? "rtl" : "ltr";
  }, [lang, ready]);

  return <Ctx.Provider value={{ lang, setLang, ready }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
