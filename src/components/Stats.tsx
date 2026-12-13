"use client";

import { useEffect, useRef } from "react";
import { stats, pick, type Locale } from "@content/site";

function toFa(s: string) {
  return s.replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
}

type Parsed = { n: number | null; raw: string; pre: string; suf: string; fa: boolean };

function parseNum(raw: string): Parsed {
  const faMap = "۰۱۲۳۴۵۶۷۸۹";
  const isFa = /[۰-۹]/.test(raw);
  const s = raw.replace(/[٬,]/g, "");
  let i = 0;
  while (i < s.length && !/[0-9]/.test(s[i]) && faMap.indexOf(s[i]) < 0) i++;
  const pre = s.slice(0, i);
  let numStr = "";
  let j = i;
  while (j < s.length && (/[0-9]/.test(s[j]) || faMap.indexOf(s[j]) >= 0)) {
    const c = s[j];
    numStr += faMap.indexOf(c) >= 0 ? String(faMap.indexOf(c)) : c;
    j++;
  }
  const suf = s.slice(j);
  if (numStr === "") return { n: null, raw, pre: "", suf: "", fa: isFa };
  return { n: parseInt(numStr, 10), raw, pre, suf, fa: isFa };
}

export function Stats({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    const nums = Array.from(container.querySelectorAll<HTMLDivElement>(".stat-num"));

    const run = () => {
      nums.forEach((el, i) => {
        if (el.dataset.done) return;
        el.dataset.done = "1";
        const raw = pick(stats[i].num, locale);
        const p = parseNum(raw);
        if (p.n == null) {
          el.textContent = raw;
          return;
        }
        const n = p.n;
        const start = performance.now();
        const dur = 1100;
        const step = (t: number) => {
          const k = Math.min(1, (t - start) / dur);
          const e = 1 - Math.pow(1 - k, 3);
          const cur = Math.round(n * e);
          let f = cur.toLocaleString("en-US");
          if (p.fa) f = toFa(f.replace(/,/g, "٬"));
          el.textContent = p.pre + f + p.suf;
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    };

    if (typeof IntersectionObserver === "undefined") {
      run();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          run();
          io.disconnect();
        }
      }),
      { threshold: 0.3 }
    );
    io.observe(container);
    return () => io.disconnect();
  }, [locale]);

  return (
    <section className="stats-band">
      <div className="container-x">
        <div className="stats" ref={ref}>
          {stats.map((s, i) => (
            <div className="stat" key={i}>
              <div className="stat-num">{pick(s.num, locale)}</div>
              <div className="stat-label">{pick(s.label, locale)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
