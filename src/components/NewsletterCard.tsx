"use client";
import Link from "next/link";
import { Card } from "@heroui/react";
import type { NewsletterMdxMeta } from "@/lib/newsletters-mdx";
import { formatDate } from "@/lib/format";

interface NewsletterCardProps {
  newsletter: NewsletterMdxMeta;
}

export default function NewsletterCard({ newsletter }: NewsletterCardProps) {
  return (
    <Link href={`/newsletters/${newsletter.slug}`} className="group block h-full">
      <Card className="h-full border border-border bg-card group-hover:border-accent transition-colors duration-200">
        <Card.Content className="p-6 flex flex-col gap-3">
          <p className="text-xs text-accent font-semibold tracking-widest uppercase">
            {formatDate(newsletter.date)}
          </p>
          <h3 className="font-semibold text-lg leading-snug group-hover:text-accent transition-colors">
            {newsletter.title}
          </h3>
          {newsletter.excerpt && (
            <p className="text-sm text-muted leading-relaxed">{newsletter.excerpt}</p>
          )}
          <p className="text-accent text-sm font-medium mt-auto pt-2">
            Read more →
          </p>
        </Card.Content>
      </Card>
    </Link>
  );
}
