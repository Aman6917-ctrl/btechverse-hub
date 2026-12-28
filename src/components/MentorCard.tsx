import { useState } from "react";
import { Link } from "react-router-dom";
import { Briefcase, Building2, Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/motion/primitives";
import { getMentorImageUrl } from "@/lib/mentor-image";
import type { Mentor } from "@/data/mentors";

const MAX_SKILLS = 3;

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

/** "SDE-2 @ Innovapptive" -> { title: "SDE-2", company: "Innovapptive" } */
function splitRole(role: string) {
  const i = role.indexOf("@");
  if (i === -1) return { title: role.trim(), company: "" };
  return { title: role.slice(0, i).trim(), company: role.slice(i + 1).trim() };
}

function Avatar({ mentor }: { mentor: Mentor }) {
  const [imgError, setImgError] = useState(!mentor.image);
  return (
    <div className="relative w-fit shrink-0">
      <span className="block w-fit rounded-full bg-gradient-to-br from-accent via-primary/60 to-primary p-[2px]">
        {imgError ? (
          <span
            className="flex h-16 w-16 items-center justify-center rounded-full bg-card text-lg font-semibold text-primary ring-2 ring-card"
            aria-label={mentor.name}
          >
            {getInitials(mentor.name)}
          </span>
        ) : (
          <img
            src={getMentorImageUrl(mentor.image)}
            alt={mentor.name}
            className="h-16 w-16 rounded-full bg-card object-cover ring-2 ring-card"
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        )}
      </span>
      {mentor.available && (
        <span
          className="absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full border-2 border-card bg-emerald-500"
          title="Available for sessions"
          aria-hidden
        />
      )}
    </div>
  );
}

type MentorCardProps = {
  mentor: Mentor;
  onBook: () => void;
  /** Sessions need a plan, and whether this student has one. */
  paidOnly?: boolean;
  hasPlan?: boolean;
};

export function MentorCard({ mentor, onBook, paidOnly, hasPlan }: MentorCardProps) {
  const { title, company } = splitRole(mentor.role);
  const shown = mentor.expertise.slice(0, MAX_SKILLS);
  const extra = mentor.expertise.length - shown.length;
  const isFree = !paidOnly && /free/i.test(mentor.price);
  const locked = mentor.available && paidOnly && !hasPlan;

  return (
    <SpotlightCard className="h-full p-5 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div
        className="pointer-events-none absolute -inset-x-5 -top-5 h-32 rounded-t-2xl bg-gradient-to-b from-primary/[0.09] to-transparent"
        aria-hidden
      />

      <div className="relative flex h-full flex-col">
        <div className="mb-5 flex items-center justify-between">
          {mentor.available ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
              </span>
              Available
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
              <Clock className="h-3 w-3" />
              Busy
            </span>
          )}
          <span
            className={
              isFree
                ? "rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold text-accent-foreground"
                : "rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-semibold text-foreground"
            }
          >
            {paidOnly ? "With Pro ₹699" : mentor.price}
          </span>
        </div>

        <Avatar mentor={mentor} />

        <div className="mt-4 min-h-[4.75rem]">
          <h3 className="font-display text-lg font-semibold leading-tight tracking-tight text-foreground">{mentor.name}</h3>
          <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-muted-foreground">{title}</p>
          {company && (
            <p className="mt-1.5 inline-flex max-w-full items-center gap-1.5 text-[13px] font-medium text-foreground/85">
              <Building2 className="h-3.5 w-3.5 shrink-0 text-primary" />
              <span className="truncate">{company}</span>
            </p>
          )}
        </div>

        <div className="mt-4 flex items-center gap-2 border-t border-border pt-4 text-[13px] text-muted-foreground">
          <Briefcase className="h-3.5 w-3.5 text-primary" />
          <span>
            <span className="font-medium text-foreground">{mentor.experience}</span> experience
          </span>
        </div>

        <div className="mb-5 mt-3.5 flex min-h-[3.75rem] flex-wrap content-start gap-1.5">
          {shown.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-border bg-background/70 px-2.5 py-1 text-xs font-medium leading-none text-muted-foreground"
            >
              {skill}
            </span>
          ))}
          {extra > 0 && (
            <span
              className="rounded-full bg-primary/10 px-2.5 py-1 font-mono text-[11px] font-medium leading-none text-primary"
              title={mentor.expertise.slice(MAX_SKILLS).join(", ")}
            >
              +{extra}
            </span>
          )}
        </div>

        {locked ? (
          <Button className="mt-auto w-full" asChild>
            <Link to="/#pricing">Get a plan to book</Link>
          </Button>
        ) : (
          <Button
            variant={mentor.available ? "default" : "outline"}
            className="mt-auto w-full"
            disabled={!mentor.available}
            onClick={onBook}
          >
            {mentor.available ? (
              <>
                <Calendar />
                Book session
              </>
            ) : (
              "Join waitlist"
            )}
          </Button>
        )}
      </div>
    </SpotlightCard>
  );
}
