import { getApiBase } from "@/lib/api-base";

let lastPing = 0;

/**
 * The API host sleeps when idle and takes many seconds to start.
 * Ping it early so it is awake by the time a note or the AI is opened.
 */
export function wakeApi() {
  if (Date.now() - lastPing < 5 * 60_000) return;
  lastPing = Date.now();
  void fetch(`${getApiBase()}/health`, { mode: "no-cors" }).catch(() => {
    lastPing = 0;
  });
}
