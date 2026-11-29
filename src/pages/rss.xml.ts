import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getSortedLogs } from "../lib/log";

export async function GET(context: APIContext) {
  const sorted = await getSortedLogs();

  return rss({
    title: "Benjamin Fink - Log",
    description: "Dev log - thoughts, learnings, and things I'm working on.",
    site: context.site!,
    // The default appends "/" after the #fragment, which breaks the anchor.
    trailingSlash: false,
    // Entries are untitled short posts, so the post itself is the description.
    // Link to the archive: /log/ only shows the most recent entries.
    items: sorted.map((entry) => ({
      description: entry.rendered?.html ?? entry.body,
      pubDate: entry.data.date,
      link: `/log/archive/#${entry.id}`,
    })),
  });
}
