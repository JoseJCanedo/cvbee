import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import MdxRenderer from "@/components/MdxRenderer";
import { getResourceBySlug, getAllResourceSlugs } from "@/lib/resources";
import { formatDate } from "@/lib/format";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllResourceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);
  if (!resource) return {};
  return {
    title: resource.title,
    description: resource.excerpt,
  };
}

export default async function ResourcePage({ params }: PageProps) {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);

  if (!resource) notFound();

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
              {resource.author && `By ${resource.author} · `}{formatDate(resource.date)}
            </p>
            <h1 className="text-4xl font-semibold tracking-tight leading-tight mb-4">
              {resource.title}
            </h1>
            {resource.excerpt && (
              <p className="text-lg text-muted leading-relaxed">{resource.excerpt}</p>
            )}
          </header>

          <hr className="border-border mb-10" />

          <MdxRenderer source={resource.content} />

        </div>
      </main>
      <Footer />
    </>
  );
}
