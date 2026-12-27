type Group = { label: string; done: number; total: number; color: string };

export function ProgressCard({ done, total, groups }: { done: number; total: number; groups: Group[] }) {
  const percent = total ? Math.round((done / total) * 100) : 0;
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Your progress</p>
          <p className="mt-1 font-display text-3xl font-semibold tracking-tight text-foreground">
            {percent}%
            <span className="ml-2 text-sm font-normal text-muted-foreground">
              {done} of {total} solved
            </span>
          </p>
        </div>
        {groups.length > 0 && (
          <dl className="flex gap-5">
            {groups.map((group) => (
              <div key={group.label}>
                <dt className={`text-xs font-semibold uppercase tracking-wide ${group.color}`}>{group.label}</dt>
                <dd className="mt-1 text-sm font-medium text-foreground">
                  {group.done}/{group.total}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      <div
        className="mt-4 h-2 overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-label="Questions solved"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="h-full rounded-full bg-primary transition-[width] duration-500" style={{ width: `${percent}%` }} />
      </div>
      <p className="mt-3 text-xs text-muted-foreground">Saved on this device.</p>
    </div>
  );
}
