import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";
import { KIT_FORM_ID, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/hotels", "/guides", "/about", "/trips", "/privacy", "/terms", "/accessibility"].map((path) => ({ url: `${SITE_URL}${path}` })),
    ...(KIT_FORM_ID ? [{ url: `${SITE_URL}/alerts` }] : []),
    ...guides.map(({ slug, updated }) => ({ url: `${SITE_URL}/guides/${slug}`, lastModified: updated })),
  ];
}
