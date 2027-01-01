import { track } from "@/lib/analytics";
import { createContext, useCallback, useContext, useEffect, useState, ReactNode } from "react";
import type { User } from "firebase/auth";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut as firebaseSignOut,
  setPersistence,
  browserLocalPersistence,
} from "firebase/auth";
import { getFirebaseAuth, isFirebaseConfigured } from "@/integrations/firebase/config";

/** Comma-separated list of admin emails (env: VITE_ADMIN_EMAILS). First entry is default admin. */
const DEFAULT_ADMIN_EMAILS = ["amanvverma109@gmail.com"];

function getAdminEmails(): string[] {
  const raw = import.meta.env.VITE_ADMIN_EMAILS;
  const fromEnv = raw && typeof raw === "string"
    ? raw.split(",").map((e: string) => e.trim().toLowerCase()).filter(Boolean)
    : [];
  return fromEnv.length > 0 ? fromEnv : DEFAULT_ADMIN_EMAILS;
}

interface AuthContextType {
  user: User | null;
  session: null;
  loading: boolean;
  isAdmin: boolean;
  /** Set when Google sign-in fails (e.g. user cancelled popup). Clear after reading. */
  redirectError: Error | null;
  signUp: (email: string, password: string) => Promise<{ error: Error | null }>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signInWithGoogle: () => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  clearRedirectError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(isFirebaseConfigured);
  const [redirectError, setRedirectError] = useState<Error | null>(null);
  const auth = isFirebaseConfigured ? getFirebaseAuth() : null;

  useEffect(() => {
    if (!auth) {
      setUser(null);
      setLoading(false);
      return;
    }
    setPersistence(auth, browserLocalPersistence).catch(() => {});
    let nullTimeoutId: ReturnType<typeof setTimeout> | null = null;
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser !== null) {
        if (nullTimeoutId) clearTimeout(nullTimeoutId);
        nullTimeoutId = null;
        setUser(firebaseUser);
        setLoading(false);
        return;
      }
      // Firebase often fires once with null before restoring persisted session.
      // Delay treating null as "logged out" so we don't flash the login page.
      if (nullTimeoutId) clearTimeout(nullTimeoutId);
      nullTimeoutId = setTimeout(() => {
        nullTimeoutId = null;
        setUser(null);
        setLoading(false);
      }, 200);
    });
    return () => {
      if (nullTimeoutId) clearTimeout(nullTimeoutId);
      unsubscribe();
    };
  }, [auth]);

  const missingFirebaseError = () =>
    new Error("Firebase is not configured. Add VITE_FIREBASE_* keys to .env and restart.");

  const signUp = async (email: string, password: string) => {
    if (!auth) return { error: missingFirebaseError() };
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      void track("sign_up", { method: "email" });
      return { error: null };
    } catch (err) {
      return { error: err as Error };
    }
  };

  const signIn = async (email: string, password: string) => {
    if (!auth) return { error: missingFirebaseError() };
    try {
      await signInWithEmailAndPassword(auth, email, password);
      void track("login", { method: "email" });
      return { error: null };
    } catch (err) {
      return { error: err as Error };
    }
  };

  const signInWithGoogle = async () => {
    if (!auth) {
      const error = missingFirebaseError();
      setRedirectError(error);
      return { error };
    }
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      void track("login", { method: "google" });
      return { error: null };
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (code !== "auth/popup-closed-by-user" && code !== "auth/cancelled-popup-request") {
        setRedirectError(err as Error);
      }
      return { error: err as Error };
    }
  };

  const clearRedirectError = useCallback(() => setRedirectError(null), []);

  const signOut = async () => {
    if (!auth) return;
    await firebaseSignOut(auth);
  };

  const adminEmails = getAdminEmails();
  const isAdmin = !!user?.email && adminEmails.includes(user.email.toLowerCase());

  return (
    <AuthContext.Provider
      value={{
        user,
        session: null,
        loading,
        isAdmin,
        redirectError,
        signUp,
        signIn,
        signInWithGoogle,
        signOut,
        clearRedirectError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
