"use client";
import Link from "next/link";
import { Card } from "@heroui/react";
import type { ResourceMeta } from "@/lib/resources";
import { formatDate } from "@/lib/format";

interface ResourceCardProps {
  resource: ResourceMeta;
}

export default function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <Link href={`/resources/${resource.slug}`} className="group block h-full">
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
  );
}
