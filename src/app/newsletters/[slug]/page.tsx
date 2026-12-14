import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import MdxRenderer from "@/components/MdxRenderer";
import { getNewsletterBySlug, getAllNewsletterSlugs } from "@/lib/newsletters-mdx";
import { formatDate } from "@/lib/format";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllNewsletterSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const newsletter = getNewsletterBySlug(slug);
  if (!newsletter) return {};
  return {
    title: newsletter.title,
    description: newsletter.excerpt,
  };
}

export default async function NewsletterPage({ params }: PageProps) {
  const { slug } = await params;
  const newsletter = getNewsletterBySlug(slug);

  if (!newsletter) notFound();

  return (
    <>
      <NavBar />
      <main className="min-h-screen pt-28 pb-20">
        <div className="max-w-2xl mx-auto px-6">

          <Link
            href="/resources"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors mb-10"
          >
            ← Back to Resources
          </Link>

          <header className="mb-10">
            <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-3">
              Newsletter · {formatDate(newsletter.date)}
            </p>
            <h1 className="text-4xl font-semibold tracking-tight leading-tight mb-4">
              {newsletter.title}
            </h1>
            {newsletter.excerpt && (
              <p className="text-lg text-muted leading-relaxed">{newsletter.excerpt}</p>
            )}
          </header>

          <hr className="border-border mb-10" />

          <MdxRenderer source={newsletter.content} />

        </div>
      </main>
      <Footer />
    </>
  );
}
