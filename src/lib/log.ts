import { getCollection, type CollectionEntry } from "astro:content";

export type LogEntry = CollectionEntry<"log">;

/** All log entries, newest first. */
export async function getSortedLogs(): Promise<LogEntry[]> {
  const logs = await getCollection("log");
  return logs.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/**
 * YYYY-MM-DD. Frontmatter dates parse as UTC midnight, so read them in UTC
 * (and use getUTCFullYear, not getFullYear) or a build machine behind UTC
 * shows the previous day.
 */
export function formatDate(date: Date): string {
  return date.toISOString().split("T")[0];
}
