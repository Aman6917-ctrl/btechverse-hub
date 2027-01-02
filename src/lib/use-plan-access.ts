import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { getApiBase } from "@/lib/api-base";
import { apiFetch } from "@/lib/api-fetch";
import { membershipOf, type OwnedPlan } from "@/lib/membership";

/** Fired after a purchase or a session request, so every plan button re-reads the student's plans. */
export const PLANS_CHANGED = "bv-plans-changed";

/**
 * Whether plans are on sale right now and what this student's plans open:
 * hasPlan = an unused mentor session, hasAccess = interview prep (any plan still valid).
 */
export function usePlanAccess() {
  const { user } = useAuth();
  const [paidOnly, setPaidOnly] = useState<boolean | null>(null);
  const [plans, setPlans] = useState<OwnedPlan[] | null>(null);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const reload = () => setVersion((v) => v + 1);
    window.addEventListener(PLANS_CHANGED, reload);
    return () => window.removeEventListener(PLANS_CHANGED, reload);
  }, []);

  useEffect(() => {
    fetch(`${getApiBase()}/api/payments/config`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("config"))))
      .then((data) => setPaidOnly(!!data?.enabled))
      // If we cannot ask, paid features stay locked.
      .catch(() => setPaidOnly(true));
  }, []);

  useEffect(() => {
    setPlans(null);
    if (!paidOnly) return;
    if (!user) return setPlans([]);
    let cancelled = false;
    apiFetch("/api/payments/mine")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled) setPlans(data?.plans ?? []);
      })
      .catch(() => {
        if (!cancelled) setPlans([]); // stays locked
      });
    return () => {
      cancelled = true;
    };
  }, [user, paidOnly, version]);

  const refresh = useCallback(() => window.dispatchEvent(new Event(PLANS_CHANGED)), []);
  return {
    paidOnly: !!paidOnly,
    /** The plan actually bought, for badges and My Plan. Null while plans are not on sale. */
    member: membershipOf(plans ?? []),
    hasPlan: !!plans?.some((p) => p.sessionAvailable === true),
    hasAccess: paidOnly === false || !!plans?.length,
    // Pro tools. "interview" is the retired plan that Pro replaced.
    isPro: paidOnly === false || !!plans?.some((p) => p.plan === "pro" || p.plan === "interview"),
    checking: paidOnly === null || (paidOnly && plans === null),
    refresh,
  };
}
