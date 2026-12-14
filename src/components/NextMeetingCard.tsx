import Link from "next/link";
import { MEETING_INFO, MEETING_LOCATIONS } from "@/lib/constants";
import { formatDate, formatTime } from "@/lib/format";
import type { ClubEvent } from "@/lib/events";

interface NextMeetingCardProps {
  meeting: ClubEvent;
  wide?: boolean; // details and map side by side on large screens
}

export default function NextMeetingCard({ meeting, wide }: NextMeetingCardProps) {
  const place = MEETING_LOCATIONS.find((l) => l.name === meeting.location);
  const cancelled = meeting.status === "cancelled";

  return (
    <div className={`rounded-xl border border-border bg-card p-6 ${wide && place && !cancelled ? "grid gap-6 lg:grid-cols-2" : ""}`}>
      <div>
        <h2 className="text-accent font-semibold tracking-widest text-sm uppercase mb-3">Next meeting</h2>
        <p className={`text-2xl md:text-3xl font-bold ${cancelled ? "line-through" : ""}`}>
          {formatDate(meeting.date, { weekday: "long" })}
        </p>
        <p className="text-lg font-semibold mt-1">
          {cancelled ? "Cancelled" : `${formatTime(meeting.time)} Eastern`}
        </p>
        {meeting.summary && <p className="text-foreground/75 mt-2">{meeting.summary}</p>}
        {!cancelled && (
          <div className="mt-4">
            {meeting.location ? (
              <p className="font-medium">{meeting.location}</p>
            ) : (
              <p>
                Location to be confirmed.{" "}
                <Link href="/contact" className="text-accent underline">Contact us</Link> before you go.
              </p>
            )}
            {place && (
              <>
                <p className="text-sm text-muted">{place.address}</p>
                <a href={place.googleMapsUrl} className="inline-block mt-2 text-sm font-medium text-accent underline">
                  Open in Google Maps
                </a>
              </>
            )}
          </div>
        )}
        <p className="text-sm text-muted mt-4">{MEETING_INFO.schedule}. Visitors are welcome.</p>
      </div>
      {place && !cancelled && (
        <iframe
          title={`Map of ${place.name}`}
          src={`https://www.google.com/maps?q=${encodeURIComponent(place.address)}&output=embed`}
          loading="lazy"
          className={`w-full rounded-lg border border-border ${wide ? "h-64 lg:h-full lg:min-h-64" : "mt-4 h-48"}`}
        />
      )}
    </div>
  );
}
