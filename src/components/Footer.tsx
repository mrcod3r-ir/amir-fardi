import Link from "next/link";
import { footer, nav, site, pick, type Locale } from "@content/site";

const EXPLORE: (keyof typeof nav)[] = ["about", "art", "management", "skills", "honors", "contact"];

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="footer">
      <div className="container-x">
        <div className="footer-top">
          <div style={{ maxWidth: 380 }}>
            <Link className="brand" href="#top" style={{ marginBottom: 14 }}>
              <svg className="brand-mark" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                <polygon points="20,2 33,7 38,20 33,33 20,38 7,33 2,20 7,7" stroke="currentColor" strokeWidth="1.6" />
                <polygon points="20,9 28,12 31,20 28,28 20,31 12,28 9,20 12,12" fill="currentColor" opacity="0.55" />
              </svg>
              <span>
                <span className="brand-name">{pick(site.name, locale)}</span>
                <br />
                <span className="brand-sub">{pick(site.brandSub, locale)}</span>
              </span>
            </Link>
            <p className="footer-meta" style={{ marginTop: 14 }}>
              {pick(footer.meta, locale)}
            </p>
          </div>

          <div>
            <h4 className="font-display" style={{ margin: "0 0 10px", fontSize: "1rem" }}>
              {pick(footer.linksTitle, locale)}
            </h4>
            <div style={{ display: "grid", gap: 6 }}>
              {EXPLORE.map((k) => (
                <Link
                  key={k}
                  className="nav-link"
                  style={{ display: "inline-block", padding: "4px 0" }}
                  href={`#${k}`}
                >
                  {pick(nav[k], locale)}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bot">
          <span>{pick(footer.rights, locale)}</span>
          <span>{pick(footer.craft, locale)}</span>
        </div>
      </div>
    </footer>
  );
}
