import { readCollection, toISODate } from "@/lib/content";
import { MEETING_DEFAULTS } from "@/lib/constants";

export type EventStatus = "scheduled" | "cancelled" | "moved";

export interface ClubEvent {
  slug: string;
  title: string;
  type: string; // "meeting", "course", "workshop" or "public"
  date: string; // YYYY-MM-DD, Eastern
  time: string; // 24-hour "HH:MM"
  location: string; // "" when not yet confirmed
  status: EventStatus;
  summary: string;
}

/** Today's date in Eastern time as YYYY-MM-DD. */
export function todayEastern(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(now);
}

/** Date of the second Monday of a month (monthIndex may overflow into next year). */
export function secondMonday(year: number, monthIndex: number): string {
  const first = new Date(Date.UTC(year, monthIndex, 1));
  const day = 1 + ((8 - first.getUTCDay()) % 7) + 7;
  return new Date(Date.UTC(year, monthIndex, day)).toISOString().slice(0, 10);
}

/** All event files, oldest first. */
export function getEvents(): ClubEvent[] {
  return readCollection("events")
    .map(({ slug, data }) => ({
      slug,
      title: String(data.title),
      type: String(data.type ?? "meeting"),
      date: toISODate(data.date),
      time: String(data.time),
      location: String(data.location ?? ""),
      status: (data.status ?? "scheduled") as EventStatus,
      summary: String(data.summary ?? ""),
    }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

/**
 * The next monthly meeting. An event file of type "meeting" replaces the
 * second-Monday rule for its month, even when it moves the date.
 */
export function getNextMeeting(now: Date = new Date()): ClubEvent {
  const today = todayEastern(now);
  const [year, month] = today.split("-").map(Number);
  const meetings = getEvents().filter((e) => e.type === "meeting");

  for (let offset = 0; ; offset++) {
    const ruleDate = secondMonday(year, month - 1 + offset);
    const override = meetings.find((e) => e.date.slice(0, 7) === ruleDate.slice(0, 7));
    const meeting: ClubEvent = override ?? {
      slug: ruleDate,
      title: "Monthly meeting",
      type: "meeting",
      date: ruleDate,
      time: MEETING_DEFAULTS.time,
      location: MEETING_DEFAULTS.location,
      status: "scheduled",
      summary: "",
    };
    if (meeting.date >= today) return meeting;
  }
}
