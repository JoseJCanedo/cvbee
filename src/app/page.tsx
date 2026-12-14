import Link from "next/link";
import NavBar from "@/components/NavBar";
import NextMeetingCard from "@/components/NextMeetingCard";
import HeroSection from "@/components/HeroSection";
import AlertBanner from "@/components/AlertBanner";
import UpdatesPreview from "@/components/UpdatesPreview";
import ResourcesPreview from "@/components/ResourcesPreview";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { getAllPosts } from "@/lib/mdx";
import { getNextMeeting } from "@/lib/events";
import { getActiveAlerts } from "@/lib/alerts";
import { getAllResources } from "@/lib/resources";
import { getPage } from "@/lib/pages";

export default function HomePage() {
  const meeting = getNextMeeting();
  const alerts = getActiveAlerts();
  const oxbow = getPage("oxbow");
  const changed = meeting.status !== "scheduled";

  return (
    <>
      <NavBar />
      <JsonLd meeting={meeting} />
      <main>
        {(changed || alerts.length > 0) && (
          <div className="max-w-6xl mx-auto px-6 pt-20 space-y-3">
            {changed && (
              <AlertBanner
                status="danger"
                title={meeting.status === "cancelled" ? "The next meeting is cancelled" : "The next meeting has moved"}
                body="See the meeting details below."
              />
            )}
            {alerts.map((a) => (
              <AlertBanner key={a.slug} status={a.level === "info" ? "accent" : a.level} title={a.title} body={a.body} link={a.link} />
            ))}
          </div>
        )}
        <HeroSection />
        <section id="meetings" className="py-16 bg-card/50">
          <div className="max-w-6xl mx-auto px-6">
            <NextMeetingCard meeting={meeting} wide />
          </div>
        </section>
        <UpdatesPreview posts={getAllPosts().slice(0, 3)} />
        <section className="py-16">
          <div className="max-w-2xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-semibold tracking-tight mb-4">{oxbow.title}</h2>
            <p className="text-foreground/70 leading-relaxed">{oxbow.content}</p>
            <Link href="/about" className="inline-block mt-4 text-accent font-semibold underline">About the club</Link>
          </div>
        </section>
        <ResourcesPreview resources={getAllResources().slice(0, 3)} />
      </main>
      <Footer />
    </>
  );
}
