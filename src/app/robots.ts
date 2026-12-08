import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Prerendered at build time, which the static export (cPanel) requires.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/track/" },
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  };
}
