import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import ResourceCard from "@/components/ResourceCard";
import NewsletterCard from "@/components/NewsletterCard";
import { getAllResources } from "@/lib/resources";
import { getAllNewsletters } from "@/lib/newsletters-mdx";
import MdxRenderer from "@/components/MdxRenderer";
import { getPage } from "@/lib/pages";
import { SITE_SHORT_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Resources",
  description: `Beekeeping knowledge articles and newsletter archive from the ${SITE_SHORT_NAME}.`,
};

export default function ResourcesPage() {
  const resources = getAllResources();
  const newsletters = getAllNewsletters();

  return (
    <>
      <NavBar />
      <main className="min-h-screen pt-24 pb-20">
        <div className="max-w-6xl mx-auto px-6">

          {/* Page header */}
          <div className="mb-16">
            <p className="text-accent font-semibold tracking-widest text-sm uppercase mb-3">
              Knowledge &amp; Newsletters
            </p>
            <h1 className="text-4xl font-semibold tracking-tight leading-tight">
              Resources
            </h1>
          </div>

          <section className="mb-20 max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight mb-6">{getPage("resources-links").title}</h2>
            <MdxRenderer source={getPage("resources-links").content} />
          </section>

          {/* Newsletters */}
          <section className="mb-20">
            <h2 className="text-2xl font-semibold tracking-tight mb-6">Newsletter Archive</h2>
            {newsletters.length === 0 ? (
              <p className="text-muted">No newsletters posted yet — check back soon!</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {newsletters.map((nl) => (
                  <NewsletterCard key={nl.slug} newsletter={nl} />
                ))}
              </div>
            )}
          </section>

          {/* Knowledge articles */}
          <section>
            <h2 className="text-2xl font-semibold tracking-tight mb-6">Knowledge Articles</h2>
            {resources.length === 0 ? (
              <p className="text-muted">No articles yet — check back soon!</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {resources.map((resource) => (
                  <ResourceCard key={resource.slug} resource={resource} />
                ))}
              </div>
            )}
          </section>

        </div>
      </main>
      <Footer />
    </>
  );
}
