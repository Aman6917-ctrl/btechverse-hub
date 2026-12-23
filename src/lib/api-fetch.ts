import { getApiBase } from "@/lib/api-base";
import { getFirebaseAuth, isFirebaseConfigured } from "@/integrations/firebase/config";

/** Current Firebase ID token, or null when signed out. */
export async function getIdToken(): Promise<string | null> {
  if (!isFirebaseConfigured) return null;
  const auth = getFirebaseAuth();
  await auth.authStateReady();
  return (await auth.currentUser?.getIdToken()) ?? null;
}

/** fetch() against our API with the signed-in user's token attached. */
export async function apiFetch(path: string, init: RequestInit = {}): Promise<Response> {
  const headers = new Headers(init.headers);
  const token = await getIdToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);
  return fetch(`${getApiBase()}${path}`, { ...init, headers });
}
