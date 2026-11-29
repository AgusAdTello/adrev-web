"use client";

import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/next";

const CONSENT_KEY = "adrev_cookie_consent";

export function ConsentAnalytics() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const checkConsent = () => {
      setAllowed(localStorage.getItem(CONSENT_KEY) === "accepted");
    };

    checkConsent();

    const handleUpdate = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      setAllowed(customEvent.detail === "accepted");
    };

    window.addEventListener("adrev-consent-updated", handleUpdate);
    return () => {
      window.removeEventListener("adrev-consent-updated", handleUpdate);
    };
  }, []);

  if (!allowed) return null;

  return <Analytics />;
}