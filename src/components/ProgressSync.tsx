import { useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { apiFetch } from "@/lib/api-fetch";
import { mergeItems, PROGRESS_CHANGED, PROGRESS_SYNCED, readItems, switchOwner, writeItems } from "@/lib/progress-store";

/** Keeps the signed-in student's sheet progress on their account. Renders nothing. */
export function ProgressSync() {
  const { user } = useAuth();
  const uid = user?.uid;

  useEffect(() => {
    if (!uid) return;
    switchOwner(uid);
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;

    const sync = async () => {
      try {
        const res = await apiFetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ items: readItems() }),
        });
        if (!res.ok || stopped) return;
        const { items } = await res.json();
        if (stopped) return;
        // Merge again: something may have been ticked while the request was on its way.
        writeItems(mergeItems(items ?? {}, readItems()));
        window.dispatchEvent(new Event(PROGRESS_SYNCED));
      } catch {
        /* offline: the browser copy is kept and sent next time */
      }
    };
    const soon = () => {
      clearTimeout(timer);
      timer = setTimeout(sync, 2000);
    };

    sync();
    window.addEventListener(PROGRESS_CHANGED, soon);
    window.addEventListener("focus", soon);
    return () => {
      stopped = true;
      clearTimeout(timer);
      window.removeEventListener(PROGRESS_CHANGED, soon);
      window.removeEventListener("focus", soon);
    };
  }, [uid]);

  return null;
}
