import { readCollection, toISODate } from "@/lib/content";

export interface Post {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  author?: string;
  content: string;
}

export type PostMeta = Omit<Post, "content">;

/** Newest first. */
export function getAllPosts(): Post[] {
  return readCollection("updates")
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

export function getAllPostSlugs(): string[] {
  return getAllPosts().map((item) => item.slug);
}

export function getPostBySlug(slug: string): Post | null {
  return getAllPosts().find((item) => item.slug === slug) ?? null;
}
