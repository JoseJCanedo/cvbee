import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import NextMeetingCard from "@/components/NextMeetingCard";
import EventItem from "@/components/EventItem";
import { getEvents, getNextMeeting, todayEastern } from "@/lib/events";

export const metadata: Metadata = {
  title: "Events",
  description: "CVBA meetings on the second Monday of each month at 6:00 PM, plus classes, workshops and public events.",
};

export default function EventsPage() {
  const next = getNextMeeting();
  const today = todayEastern();
  const events = getEvents();
  const upcoming = events.filter((e) => e.date >= today && e.slug !== next.slug);
  const past = events.filter((e) => e.date < today).reverse();

  return (
    <PageShell eyebrow="Calendar" title="Events" intro="We meet on the second Monday of each month at 6:00 PM Eastern.">
      <div className="max-w-2xl space-y-12">
        <NextMeetingCard meeting={next} />
        {upcoming.length > 0 && (
          <section>
            <h2 className="text-2xl font-semibold tracking-tight mb-4">Also coming up</h2>
            <ul className="space-y-4">{upcoming.map((e) => <EventItem key={e.slug} event={e} />)}</ul>
          </section>
        )}
        <section>
          <h2 className="text-2xl font-semibold tracking-tight mb-4">Beekeeper classes</h2>
          <p>
            Classes are hosted at Oxbow Meadows. See{" "}
            <a href="https://oxbow.columbusstate.edu/beekeeper-workshops/" className="text-accent underline">
              Oxbow&apos;s beekeeper workshops page
            </a>{" "}
            for dates, price and registration.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold tracking-tight mb-4">Past events</h2>
          <ul className="space-y-4">{past.map((e) => <EventItem key={e.slug} event={e} />)}</ul>
        </section>
      </div>
    </PageShell>
  );
}
