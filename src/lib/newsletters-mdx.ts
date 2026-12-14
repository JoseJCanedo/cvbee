import { readCollection, toISODate } from "@/lib/content";

export interface NewsletterMdx {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  author?: string;
  content: string;
}

export type NewsletterMdxMeta = Omit<NewsletterMdx, "content">;

/** Newest first. */
export function getAllNewsletters(): NewsletterMdx[] {
  return readCollection("newsletters")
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

export function getAllNewsletterSlugs(): string[] {
  return getAllNewsletters().map((item) => item.slug);
}

export function getNewsletterBySlug(slug: string): NewsletterMdx | null {
  return getAllNewsletters().find((item) => item.slug === slug) ?? null;
}
