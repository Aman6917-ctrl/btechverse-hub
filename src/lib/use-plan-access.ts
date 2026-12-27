import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { getApiBase } from "@/lib/api-base";
import { apiFetch } from "@/lib/api-fetch";

/** Fired after a purchase or a session request, so every plan button re-reads the student's plans. */
export const PLANS_CHANGED = "bv-plans-changed";

/**
 * Whether mentor sessions are paid right now, and whether this student has an unused plan.
 * Only decides what the buttons say; the server enforces the rule.
 */
export function usePlanAccess() {
  const { user } = useAuth();
  const [paidOnly, setPaidOnly] = useState(false);
  const [hasPlan, setHasPlan] = useState(false);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const reload = () => setVersion((v) => v + 1);
    window.addEventListener(PLANS_CHANGED, reload);
    return () => window.removeEventListener(PLANS_CHANGED, reload);
  }, []);

  useEffect(() => {
    fetch(`${getApiBase()}/api/payments/config`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setPaidOnly(!!data?.enabled))
      .catch(() => {
        /* the server still refuses a booking without a plan */
      });
  }, []);

  useEffect(() => {
    setHasPlan(false);
    if (!user || !paidOnly) return;
    let cancelled = false;
    apiFetch("/api/payments/mine")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled) setHasPlan(!!data?.plans?.length);
      })
      .catch(() => {
        /* stays locked */
      });
    return () => {
      cancelled = true;
    };
  }, [user, paidOnly, version]);

  const refresh = useCallback(() => window.dispatchEvent(new Event(PLANS_CHANGED)), []);
  return { paidOnly, hasPlan, refresh };
}
