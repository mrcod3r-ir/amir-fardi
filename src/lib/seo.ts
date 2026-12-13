import type { Metadata } from "next";
import { site } from "@content/site";

/** Production site URL — NEXT_PUBLIC_SITE_URL wins, else the fallback in content. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || site.url).replace(/\/$/, "");

export const description =
  "Morshed Amir Fardi — Zurkhaneh master, ritual music artist and senior sports leader from Qom, Iran. Rhythm of the drum, etiquette of the morshed, and systematic sports management.";

/** Single-page site metadata (English is the canonical/indexed language). */
export const siteMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Amir Fardi — Morshed of Zurkhaneh", template: "%s · Amir Fardi" },
  description,
  applicationName: "Amir Fardi",
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Amir Fardi",
    title: "Amir Fardi — Morshed of Zurkhaneh",
    description,
    images: [{ url: "/assets/hero.jpg", width: 2720, height: 1536, alt: "Morshed Amir Fardi" }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amir Fardi — Morshed of Zurkhaneh",
    description,
    images: ["/assets/hero.jpg"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  alternates: { canonical: siteUrl },
};

/** JSON-LD Person structured data (injected in the root layout). */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Amir Fardi",
    jobTitle: "Morshed of Zurkhaneh",
    description,
    url: siteUrl,
    image: `${siteUrl}/assets/hero.jpg`,
    address: { "@type": "PostalAddress", addressLocality: "Qom", addressCountry: "IR" },
    knowsAbout: [
      "Zurkhaneh",
      "Morshedi",
      "Tonbak",
      "Zurkhaneh Zarb",
      "Pahlavani Wrestling",
      "Ritual Music",
      "Sports Management",
    ],
    sameAs: [`https://instagram.com/${site.instagram.username}`],
  };
}
