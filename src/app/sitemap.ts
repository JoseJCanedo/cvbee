import type { MetadataRoute } from "next";
import { FOOTER_LINKS, SITE_URL } from "@/lib/constants";
import { getAllPostSlugs } from "@/lib/mdx";
import { getAllResourceSlugs } from "@/lib/resources";
import { getAllNewsletterSlugs } from "@/lib/newsletters-mdx";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    ...FOOTER_LINKS.map((l) => l.href),
    ...getAllPostSlugs().map((s) => `/updates/${s}`),
    ...getAllResourceSlugs().map((s) => `/resources/${s}`),
    ...getAllNewsletterSlugs().map((s) => `/newsletters/${s}`),
  ];
  return paths.map((p) => ({ url: `${SITE_URL}${p}` }));
}
