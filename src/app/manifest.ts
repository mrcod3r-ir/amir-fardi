import type { MetadataRoute } from "next";

/** Generated at /manifest.webmanifest during `next build`. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Amir Fardi — Morshed of Zurkhaneh",
    short_name: "Amir Fardi",
    description:
      "Multilingual resume of Morshed Amir Fardi — Zurkhaneh master, ritual music artist and sports leader from Qom, Iran.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0d12",
    theme_color: "#0a0d12",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
