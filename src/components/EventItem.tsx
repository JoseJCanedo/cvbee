import { formatDate, formatTime } from "@/lib/format";
import type { ClubEvent } from "@/lib/events";

export default function EventItem({ event }: { event: ClubEvent }) {
  return (
    <li className="rounded-xl border border-border bg-card p-6">
      <p className="text-accent text-xs font-semibold uppercase tracking-widest">
        {formatDate(event.date, { weekday: "short" })} · {formatTime(event.time)}
      </p>
      <h3 className="font-semibold text-lg mt-2">{event.title}</h3>
      {event.status !== "scheduled" && <p className="font-bold uppercase text-sm">{event.status}</p>}
      {event.summary && <p className="text-sm text-foreground/75 mt-1">{event.summary}</p>}
      <p className="text-sm text-muted mt-1">{event.location || "Location to be confirmed"}</p>
    </li>
  );
}
