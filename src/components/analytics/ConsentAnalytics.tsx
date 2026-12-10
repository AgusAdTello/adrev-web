"use client";

import { useSyncExternalStore } from "react";
import { Analytics } from "@vercel/analytics/next";

const CONSENT_KEY = "adrev_cookie_consent";
const CONSENT_EVENT = "adrev-consent-updated";

function subscribeConsent(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener(CONSENT_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(CONSENT_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

function getAnalyticsAllowed(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(CONSENT_KEY) === "accepted";
  } catch {
    return false;
  }
}

export function ConsentAnalytics() {
  const allowed = useSyncExternalStore(
    subscribeConsent,
    getAnalyticsAllowed,
    () => false
  );

  if (!allowed) return null;

  return <Analytics />;
}
