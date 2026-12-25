import { apiFetch } from "@/lib/api-fetch";

/** Signed file links are valid for an hour; reuse them for a little less. */
const TTL_MS = 45 * 60_000;
const cache = new Map<string, { at: number; request: Promise<string>; url?: string }>();

/** Temporary link for a stored file. Concurrent callers share one request. */
export function getSignedUrl(fileUrl: string): Promise<string> {
  const hit = cache.get(fileUrl);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.request;

  const request = apiFetch(`/api/presign?url=${encodeURIComponent(fileUrl)}`).then(async (res) => {
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.url) throw new Error(data.error || "Please try again in a moment.");
    const entry = cache.get(fileUrl);
    if (entry) entry.url = data.url;
    return data.url as string;
  });
  cache.set(fileUrl, { at: Date.now(), request });
  request.catch(() => cache.delete(fileUrl));
  return request;
}

/** The link if it is already here, without waiting. */
export function peekSignedUrl(fileUrl: string): string | undefined {
  const hit = cache.get(fileUrl);
  return hit && Date.now() - hit.at < TTL_MS ? hit.url : undefined;
}
