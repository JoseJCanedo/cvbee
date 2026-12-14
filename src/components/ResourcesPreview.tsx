"use client"
import Link from "next/link";
import { Card } from "@heroui/react";
import type { ResourceMeta } from "@/lib/resources";
import { formatDate } from "@/lib/format";

interface ResourcesPreviewProps {
  resources: ResourceMeta[];
}

export default function ResourcesPreview({ resources }: ResourcesPreviewProps) {
  return (
    <section id="resources" className="py-24">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <p className="text-accent font-semibold tracking-widest text-sm uppercase mb-3">
              Knowledge &amp; Newsletters
            </p>
            <h2 className="text-3xl font-semibold tracking-tight">
              Resources
            </h2>
          </div>

          <Link
            href="/resources"
            className="text-sm font-semibold text-accent hover:underline whitespace-nowrap"
          >
            View all resources →
          </Link>
        </div>

        {/* Knowledge articles grid */}
        {resources.length === 0 ? (
          <p className="text-muted">No articles yet — check back soon!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((resource) => (
              <Link
                key={resource.slug}
                href={`/resources/${resource.slug}`}
                className="group block h-full"
              >
                <Card className="h-full border border-border bg-card group-hover:border-accent transition-colors duration-200">
                  <Card.Content className="p-6 flex flex-col gap-3 h-full">
                    <p className="text-xs text-accent font-semibold tracking-widest uppercase">
                      {formatDate(resource.date)}
                    </p>
                    <h3 className="font-semibold text-lg leading-snug group-hover:text-accent transition-colors">
                      {resource.title}
                    </h3>
                    {resource.excerpt && (
                      <p className="text-sm text-muted leading-relaxed flex-1">
                        {resource.excerpt}
                      </p>
                    )}
                    <p className="text-accent text-sm font-medium mt-auto pt-2">
                      Read more →
                    </p>
                  </Card.Content>
                </Card>
              </Link>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
