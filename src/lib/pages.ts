import { readCollection } from "@/lib/content";

/** A page body from content/pages. Throws at build time if the file is missing. */
export function getPage(slug: string) {
  const page = readCollection("pages").find((p) => p.slug === slug);
  if (!page) throw new Error(`Missing content/pages/${slug}.md`);
  return {
    title: String(page.data.title),
    description: String(page.data.description ?? ""),
    content: page.content.trim(),
  };
}
