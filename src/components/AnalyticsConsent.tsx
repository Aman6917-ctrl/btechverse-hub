import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CONSENT_EVENT, analyticsAvailable, getConsent, setConsent, track, type Consent } from "@/lib/analytics";

/** Asks once for analytics permission and records page views after a yes. */
export function AnalyticsConsent() {
  const [consent, update] = useState<Consent>(getConsent);
  const { pathname } = useLocation();

  useEffect(() => {
    const sync = () => update(getConsent());
    window.addEventListener(CONSENT_EVENT, sync);
    return () => window.removeEventListener(CONSENT_EVENT, sync);
  }, []);

  useEffect(() => {
    if (consent === "granted") void track("page_view");
  }, [consent, pathname]);

  if (!analyticsAvailable || consent) return null;

  return (
    <div role="dialog" aria-label="Analytics permission" className="surface fixed inset-x-4 bottom-4 z-[70] mx-auto max-w-xl p-4 shadow-lg sm:flex sm:items-center sm:gap-4">
      <p className="text-sm text-muted-foreground">
        Can we use analytics cookies to see which features help students?{" "}
        <Link to="/privacy" className="text-primary underline">
          Privacy Policy
        </Link>
      </p>
      <div className="mt-3 flex shrink-0 gap-2 sm:mt-0">
        <Button size="sm" variant="outline" onClick={() => setConsent("denied")}>
          No thanks
        </Button>
        <Button size="sm" onClick={() => setConsent("granted")}>
          Allow
        </Button>
      </div>
    </div>
  );
}
