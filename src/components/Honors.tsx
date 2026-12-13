import { pick, type Locale, type Localized } from "@content/site";

type Honor = { featured: boolean; year: Localized; text: Localized };

export function Honors({ locale, items }: { locale: Locale; items: Honor[] }) {
  return (
    <div className="honors">
      {items.map((h, i) => (
        <div className={`honor ${h.featured ? "featured" : ""}`} key={i}>
          <div className="honor-y">{pick(h.year, locale)}</div>
          <p>{pick(h.text, locale)}</p>
        </div>
      ))}
    </div>
  );
}
