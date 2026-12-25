import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/hotels", "/guides", "/about", "/trips", "/privacy", "/terms", "/accessibility"].map((path) => ({ url: `${SITE_URL}${path}` })),
    ...guides.map(({ slug, updated }) => ({ url: `${SITE_URL}/guides/${slug}`, lastModified: updated })),
  ];
}
