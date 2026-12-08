import type { Metadata } from "next";
import { TrackTrip } from "@/components/track/TrackTrip";
import { site } from "@/content/site";
import { track } from "@/content/track";

/**
 * Shared trip page. Every /track/{token} link serves this one page (a rewrite in next.config.ts,
 * or public/.htaccess on the static host); the browser reads the token and loads the tracker.
 */
export const metadata: Metadata = {
  title: { absolute: `${track.meta.title} | ${site.name}` },
  description: track.meta.description,
  // Trip links are private to the people they're shared with.
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function TrackPage() {
  return <TrackTrip />;
}
