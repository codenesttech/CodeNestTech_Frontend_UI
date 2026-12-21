"use client";

import * as React from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "codenesttech_cookie_consent_v1";

interface ConsentState {
  essential: true;
  analytics: boolean;
  decidedAt: string;
}

const emptySubscribe = () => () => {};

function getInitialShouldShow() {
  try {
    return !localStorage.getItem(STORAGE_KEY);
  } catch {
    return false;
  }
}

export function CookieBanner() {
  const shouldShowByStorage = React.useSyncExternalStore(
    emptySubscribe,
    getInitialShouldShow,
    () => false
  );
  const [dismissed, setDismissed] = React.useState(false);

  function saveConsent(analytics: boolean) {
    const payload: ConsentState = {
      essential: true,
      analytics,
      decidedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }
    setDismissed(true);
    window.dispatchEvent(new CustomEvent("codenesttech:consent", { detail: payload }));
  }

  if (!shouldShowByStorage || dismissed) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed bottom-4 left-4 right-20 z-50 mx-auto max-w-2xl rounded-2xl border border-border-strong bg-surface/95 p-4 shadow-card backdrop-blur sm:bottom-5 sm:left-5 sm:right-auto sm:p-5"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-blue-soft text-brand-blue">
          <Cookie className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h2 className="font-heading text-sm font-bold text-foreground">
              We value your privacy
            </h2>
            <button
              type="button"
              onClick={() => saveConsent(false)}
              aria-label="Close and allow essential cookies only"
              className="rounded-lg p-1 text-foreground-subtle hover:bg-background-subtle hover:text-foreground cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-foreground-muted">
            We use essential cookies to keep this site working smoothly and optional analytics
            cookies only if you accept. Read our{" "}
            <Link href="/cookie-policy" className="font-medium text-brand-blue hover:underline">
              Cookie Policy
            </Link>
            .
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button size="sm" variant="primary" onClick={() => saveConsent(true)}>
              Accept all
            </Button>
            <Button size="sm" variant="secondary" onClick={() => saveConsent(false)}>
              Essential only
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
