import type { Metadata } from "next";
import ContentPage from "@/components/ContentPage";
import { getPage } from "@/lib/pages";

const { title, description } = getPage("new-beekeepers");
export const metadata: Metadata = { title, description };

export default function NewBeekeepersPage() {
  return <ContentPage slug="new-beekeepers" eyebrow="Getting started" />;
}
