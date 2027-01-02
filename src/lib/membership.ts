export type OwnedPlan = { plan?: string; validTill?: string; sessionAvailable?: boolean };

export type Membership = {
  name: "Plus" | "Pro";
  validTill: string;
  daysLeft: number;
  /** True while a mentor session is waiting to be booked. */
  sessionAvailable: boolean;
};

/** The student's best plan still running, or null. "interview" is the retired plan that Pro replaced. */
export function membershipOf(plans: OwnedPlan[], now = Date.now()): Membership | null {
  const live = plans.filter((p) => Date.parse(p.validTill ?? "") > now);
  if (!live.length) return null;
  const pro = live.filter((p) => p.plan === "pro" || p.plan === "interview");
  const validTill = (pro.length ? pro : live).map((p) => p.validTill!).sort((a, b) => Date.parse(b) - Date.parse(a))[0];
  return {
    name: pro.length ? "Pro" : "Plus",
    validTill,
    daysLeft: Math.ceil((Date.parse(validTill) - now) / 86_400_000),
    sessionAvailable: live.some((p) => p.sessionAvailable === true),
  };
}
