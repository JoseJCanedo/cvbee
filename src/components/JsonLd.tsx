import { CONTACT_EMAIL, MEETING_LOCATIONS, SITE_NAME, SITE_URL } from "@/lib/constants";
import type { ClubEvent } from "@/lib/events";

/** Organization and next-meeting structured data for search engines. */
export default function JsonLd({ meeting }: { meeting: ClubEvent }) {
  const place = MEETING_LOCATIONS.find((l) => l.name === meeting.location);
  const graph: object[] = [
    { "@type": "Organization", name: SITE_NAME, url: SITE_URL, email: CONTACT_EMAIL, logo: `${SITE_URL}/favicon.svg` },
  ];
  // Event markup requires a place, so it is left out until one is confirmed.
  if (place) {
    graph.push({
      "@type": "Event",
      name: `${SITE_NAME}: ${meeting.title}`,
      startDate: `${meeting.date}T${meeting.time}`,
      eventStatus: `https://schema.org/${meeting.status === "cancelled" ? "EventCancelled" : "EventScheduled"}`,
      location: { "@type": "Place", name: place.name, address: place.address },
    });
  }
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
