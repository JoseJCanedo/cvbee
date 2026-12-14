import { readCollection, toISODate } from "@/lib/content";
import { todayEastern } from "@/lib/events";

/** Alerts that have not expired. */
export function getActiveAlerts() {
  const today = todayEastern();
  return readCollection("alerts")
    .filter(({ data }) => toISODate(data.expires) >= today)
    .map(({ slug, data, content }) => ({
      slug,
      title: String(data.title),
      level: String(data.level ?? "warning") as "info" | "warning" | "danger",
      body: content.trim(),
      link: String(data.link ?? ""),
    }));
}
