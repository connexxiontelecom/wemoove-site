"use client";

import { useState, useSyncExternalStore } from "react";
import { Icon } from "@/components/ui/Icon";
import { SectionLink } from "@/components/ui/SectionLink";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { site } from "@/content/site";
import { track } from "@/content/track";
import { tokenFromPath, trackEmbedSrc } from "@/lib/track";

const noop = () => () => {};

/** The token from the address bar. `undefined` while prerendering and hydrating, `null` if missing. */
function useToken() {
  return useSyncExternalStore(
    noop,
    () => tokenFromPath(window.location.pathname),
    () => undefined,
  );
}

export function TrackTrip() {
  const token = useToken();
  if (token === null) return <Invalid />;

  return (
    <div className="lg:mx-auto lg:max-w-7xl lg:px-6 lg:py-8">
      {/* Desktop heading. On phones the tracker goes straight under the navbar, like an app. */}
      <div className="hidden items-end justify-between gap-6 pb-6 lg:flex">
        <div>
          <p className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-muted">
            <span className="relative flex h-2.5 w-2.5" aria-hidden>
              <span className="absolute inset-0 rounded-full bg-save motion-safe:animate-ping" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-save" />
            </span>
            {track.eyebrow}
          </p>
          <h1 className="text-4xl font-bold">{track.title}</h1>
        </div>
        <p className="max-w-sm text-right text-muted">{track.intro}</p>
      </div>
      <h1 className="sr-only lg:hidden">{track.title}</h1>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-6">
        <Tracker token={token} />

        <aside className="flex flex-col gap-4 px-4 py-6 sm:px-6 lg:p-0">
          <div className="rounded-3xl bg-night p-6 text-white">
            <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
              <Icon name="sos" className="h-5 w-5 text-brand" />
            </span>
            <p className="text-lg font-bold">{track.safety.title}</p>
            <p className="mt-1 text-sm text-white/75">{track.safety.body}</p>
            <div className="mt-5 flex flex-col gap-2">
              {site.contact.phones.map((p) => (
                <a
                  key={p.href}
                  href={p.href}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-4 font-semibold text-ink transition-colors hover:bg-brand-strong"
                >
                  <Icon name="phone" className="h-4 w-4" />
                  {p.label}
                </a>
              ))}
            </div>
            <SectionLink
              href={track.safety.link.href}
              className="mt-4 inline-flex min-h-11 items-center text-sm text-white/80 underline underline-offset-4 hover:text-white"
            >
              {track.safety.link.label}
            </SectionLink>
          </div>

          <div className="rounded-3xl bg-brand p-6">
            <p className="text-lg font-bold">{track.app.title}</p>
            <p className="mt-1 text-sm">{track.app.body}</p>
            <StoreBadges tone="brand" className="mt-5" />
          </div>

          <p className="flex gap-2 px-1 text-xs text-muted">
            <Icon name="check" className="h-4 w-4 shrink-0" />
            {track.privacy}
          </p>
        </aside>
      </div>
    </div>
  );
}

function Tracker({ token }: { token: string | undefined }) {
  const [loaded, setLoaded] = useState<string | null>(null);
  const ready = token !== undefined && loaded === token;

  return (
    // Phones: fills the screen under the 72px navbar. Desktop: a framed panel.
    <div className="relative h-[calc(100dvh-72px)] min-h-[480px] overflow-hidden bg-map lg:h-[calc(100dvh-13rem)] lg:min-h-[560px] lg:max-h-[820px] lg:rounded-[2rem] lg:shadow-[0_24px_60px_-20px_rgba(11,11,15,0.25)] lg:ring-1 lg:ring-line">
      {token && (
        <iframe
          key={token}
          src={trackEmbedSrc(token)}
          title={track.frameTitle}
          onLoad={() => setLoaded(token)}
          referrerPolicy="no-referrer"
          className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}
        />
      )}
      {!ready && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-map" role="status">
          <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-line">
            <span className="absolute inset-0 rounded-full border-2 border-transparent border-t-brand motion-safe:animate-spin" aria-hidden />
            <Icon name="car" className="h-6 w-6" />
          </span>
          <p className="text-sm font-semibold text-muted">{track.loading}</p>
        </div>
      )}
    </div>
  );
}

function Invalid() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-6 py-16 text-center">
      <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-line">
        <Icon name="map" className="h-6 w-6" />
      </span>
      <h1 className="mb-2 text-2xl font-bold md:text-3xl">{track.invalid.title}</h1>
      <p className="mb-8 text-muted">{track.invalid.body}</p>
      <p className="mb-4 text-sm font-semibold">{track.app.body}</p>
      <StoreBadges className="justify-center" />
    </section>
  );
}
