import type { Metadata } from "next";
import ContentPage from "@/components/ContentPage";
import { getPage } from "@/lib/pages";

const { title, description } = getPage("join");
export const metadata: Metadata = { title, description };

export default function JoinPage() {
  return <ContentPage slug="join" eyebrow="Membership" />;
}
