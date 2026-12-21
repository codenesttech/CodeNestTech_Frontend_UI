"use client";

import * as React from "react";
import Script from "next/script";

const STORAGE_KEY = "codenesttech_cookie_consent_v1";

export function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const [allowed, setAllowed] = React.useState(false);

  React.useEffect(() => {
    const read = () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw) as { analytics?: boolean };
        setAllowed(Boolean(parsed.analytics));
      } catch {
        setAllowed(false);
      }
    };

    read();
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<{ analytics?: boolean }>).detail;
      setAllowed(Boolean(detail?.analytics));
    };
    window.addEventListener("codenesttech:consent", handler);
    return () => window.removeEventListener("codenesttech:consent", handler);
  }, []);

  if (!allowed || (!gaId && !plausibleDomain)) return null;

  return (
    <>
      {gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
          </Script>
        </>
      )}
      {plausibleDomain && (
        <Script
          defer
          data-domain={plausibleDomain}
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      )}
    </>
  );
}
