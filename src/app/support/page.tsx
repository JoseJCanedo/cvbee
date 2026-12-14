import type { Metadata } from "next";
import ContentPage from "@/components/ContentPage";
import { getPage } from "@/lib/pages";

const { title, description } = getPage("support");
export const metadata: Metadata = { title, description };

export default function SupportPage() {
  return <ContentPage slug="support" eyebrow="Support" />;
}
