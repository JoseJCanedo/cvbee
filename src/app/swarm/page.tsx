import type { Metadata } from "next";
import ContentPage from "@/components/ContentPage";
import SwarmContact from "@/components/SwarmContact";
import { getPage } from "@/lib/pages";

const { title, description } = getPage("swarm");
export const metadata: Metadata = { title, description };

export default function SwarmPage() {
  return (
    <ContentPage slug="swarm" eyebrow="Swarm help">
      <SwarmContact />
    </ContentPage>
  );
}
