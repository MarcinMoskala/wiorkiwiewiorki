import type { MetadataRoute } from "next";
import { defaultDescription, siteName } from "./seo";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteName} - Wycinka drzew Warszawa`,
    short_name: siteName,
    description: defaultDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#14532d",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/logoSmall.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/logoBig.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
