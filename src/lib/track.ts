/**
 * Shared trip links (/track/{token}). The live tracker itself is the backoffice's public page,
 * shown inside our page so the address bar stays on wemooveinc.com.
 * Set NEXT_PUBLIC_TRACK_URL at build time to switch to the production backoffice.
 */
export const TRACK_EMBED_URL = (
  process.env.NEXT_PUBLIC_TRACK_URL ?? "https://staging-backoffice.wemooveinc.com/track"
).replace(/\/$/, "");

/** The token is the last part of the path: /track/{token} (or /track/{token}/ on the static host). */
export function tokenFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/track\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
}

export const trackEmbedSrc = (token: string) => `${TRACK_EMBED_URL}/${encodeURIComponent(token)}`;
