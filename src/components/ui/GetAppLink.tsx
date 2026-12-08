"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { site } from "@/content/site";

const isApple = () => /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);
const noop = () => () => {};

/**
 * The store link for this visitor's device: App Store on iPhone, iPad and Mac, Google Play otherwise.
 * The server (and the first paint) uses Google Play, then it switches after hydration.
 */
export function useStoreUrl(): string {
  const { appStore, playStore } = site.stores;
  return useSyncExternalStore(noop, () => (appStore && isApple() ? appStore : playStore), () => playStore);
}

type GetAppLinkProps = { children: ReactNode; className?: string; onClick?: () => void };

/** "Get the app": opens the right app store in a new tab, so the WeMoove site stays open. */
export function GetAppLink({ children, className = "", onClick }: GetAppLinkProps) {
  const href = useStoreUrl();
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
      {children}
      <span className="sr-only"> (opens the app store in a new tab)</span>
    </a>
  );
}
