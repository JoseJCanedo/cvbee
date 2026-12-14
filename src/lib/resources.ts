import { readCollection, toISODate } from "@/lib/content";

export interface Resource {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  author?: string;
  content: string;
}

export type ResourceMeta = Omit<Resource, "content">;

/** Newest first. */
export function getAllResources(): Resource[] {
  return readCollection("resources")
    .map(({ slug, data, content }) => ({
      slug,
      content,
      title: String(data.title ?? "Untitled"),
      date: toISODate(data.date),
      excerpt: String(data.excerpt ?? ""),
      author: String(data.author ?? ""),
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getAllResourceSlugs(): string[] {
  return getAllResources().map((item) => item.slug);
}

export function getResourceBySlug(slug: string): Resource | null {
  return getAllResources().find((item) => item.slug === slug) ?? null;
}
