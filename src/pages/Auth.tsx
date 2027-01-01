import { useState, useEffect, useRef } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock, ArrowRight, Loader2, Eye, EyeOff } from "lucide-react";

const GoogleIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden>
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
    />
  </svg>
);
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { z } from "zod";
import { safeRedirect } from "@/lib/safe-redirect";

const emailSchema = z.string().email("Please enter a valid email address");
const passwordSchema = z.string().min(6, "Password must be at least 6 characters");

export default function Auth() {
  const [isLogin, setIsLogin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  
  const { signIn, signUp, signInWithGoogle, user, loading, redirectError, clearRedirectError } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = safeRedirect(searchParams.get("redirect"));
  const hasRedirected = useRef(false);

  // Show toast when returning from Google redirect with an error (e.g. user cancelled)
  useEffect(() => {
    if (redirectError) {
      const code = (redirectError as { code?: string }).code;
      if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request" || code === "auth/user-cancelled") {
        toast({ title: "Sign-in cancelled", description: "Google sign-in was cancelled." });
      } else {
        toast({
          variant: "destructive",
          title: "Google sign-in failed",
          description: redirectError.message,
        });
      }
      clearRedirectError();
    }
  }, [redirectError, clearRedirectError, toast]);

  const scrollToTop = () => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  // Already logged in — leave /auth without full page reload
  useEffect(() => {
    if (loading || !user) return;
    if (hasRedirected.current) return;
    hasRedirected.current = true;
    navigate(redirectTo, { replace: true });
  }, [user, loading, redirectTo, navigate]);

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {};
    
    const emailResult = emailSchema.safeParse(email);
    if (!emailResult.success) {
      newErrors.email = emailResult.error.errors[0].message;
    }
    
    const passwordResult = passwordSchema.safeParse(password);
    if (!passwordResult.success) {
      newErrors.password = passwordResult.error.errors[0].message;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);

    try {
      if (isLogin) {
        const { error } = await signIn(email, password);
        if (error) {
          const code = (error as { code?: string }).code;
          if (code === "auth/invalid-credential" || code === "auth/wrong-password" || code === "auth/user-not-found") {
            toast({
              variant: "destructive",
              title: "Login Failed",
              description: "Your email or password is incorrect. Please verify your details and try again.",
            });
          } else if (code === "auth/email-not-verified" || code === "auth/requires-recent-login") {
            toast({
              variant: "destructive",
              title: "Email Not Verified",
              description: "Please verify your email address first. Check your inbox for the verification link.",
            });
          } else {
            toast({
              variant: "destructive",
              title: "Login Failed",
              description: error.message,
            });
          }
        } else {
          toast({
            title: "Welcome back! 🎉",
            description: "Successfully logged in.",
          });
          // Navigate immediately so user leaves login page; use microtask so route updates reliably
          const target = redirectTo || "/";
          setTimeout(() => navigate(target, { replace: true }), 0);
          requestAnimationFrame(() => scrollToTop());
        }
      } else {
        const { error } = await signUp(email, password);
        if (error) {
          const code = (error as { code?: string }).code;
          if (code === "auth/email-already-in-use") {
            toast({
              variant: "destructive",
              title: "Account Exists",
              description: "An account with this email already exists. Please sign in instead.",
            });
          } else {
            toast({
              variant: "destructive",
              title: "Signup Failed",
              description: error.message,
            });
          }
        } else {
          toast({
            title: "Account created! 🎉",
            description: "Welcome — redirecting you now.",
          });
          const target = redirectTo || "/";
          setTimeout(() => navigate(target, { replace: true }), 0);
        }
      }
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Something went wrong. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    try {
      const { error } = await signInWithGoogle();
      if (error) {
        toast({
          variant: "destructive",
          title: "Google sign-in failed",
          description: error.message,
        });
      } else {
        toast({ title: "Welcome! 🎉", description: "Signed in with Google." });
      }
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Error",
        description: (err as Error).message || "Try again.",
      });
    } finally {
      setGoogleLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-2"
        >
          <div className="relative flex h-11 w-11 items-center justify-center">
            <span className="absolute inset-0 rounded-full border-2 border-primary/15" aria-hidden />
            <span className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary animate-spin" aria-hidden />
            <Loader2 className="h-5 w-5 text-primary" aria-hidden />
          </div>
          <p className="text-sm text-muted-foreground">Loading…</p>
        </motion.div>
      </div>
    );
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.06, delayChildren: 0.1 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 flex pt-20 md:pt-24">
        {/* Left panel - branding (hidden on small screens) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="dark relative hidden lg:flex lg:w-[44%] xl:w-[48%] flex-col justify-center overflow-hidden px-12 xl:px-20 py-16 bg-background text-foreground"
        >
          <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-accent/20 blur-[110px]" aria-hidden />
          <div className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-primary/30 blur-[120px]" aria-hidden />
          <div className="bg-grid bg-fade-mask pointer-events-none absolute inset-0 opacity-30" aria-hidden />
          <h2 className="relative font-display text-4xl xl:text-5xl font-semibold text-foreground tracking-[-0.03em] leading-[1.05] mb-5 max-w-md">
            Notes, mentors and interview prep, <span className="font-serif font-normal italic text-accent">all in one place.</span>
          </h2>
          <p className="relative text-muted-foreground text-lg mb-10 max-w-sm">
            Create a free account, access branch-wise materials, and connect with industry mentors.
          </p>
          <ul className="relative space-y-4">
            {["Branch-wise notes & PYQs", "1:1 mentor sessions", "Company-wise interview prep"].map((point, i) => (
              <motion.li
                key={point}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="flex items-center gap-3 text-foreground font-medium"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground text-sm font-semibold">
                  {i + 1}
                </span>
                {point}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Right panel - form */}
        <div className="flex-1 flex items-center justify-center px-4 py-10 sm:px-6 lg:px-12 min-h-[calc(100vh-5rem)] md:min-h-[calc(100vh-6rem)] relative">
          <div className="absolute inset-0 bg-dots opacity-20 lg:opacity-0 pointer-events-none" aria-hidden />
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="w-full max-w-[420px] relative"
          >

          <motion.div
            variants={item}
            className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-6 sm:p-8 shadow-xl shadow-foreground/5"
          >
            <div className="text-center mb-6">
              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-foreground tracking-[-0.02em] mb-2">
                {isLogin ? "Welcome back" : "Join BTechVerse"}
              </h1>
              <p className="text-muted-foreground text-sm sm:text-base">
                {isLogin ? "Sign in to access your study resources" : "Create your free account and begin learning"}
              </p>
            </div>

            <Button
              type="button"
              variant="outline"
              className="w-full rounded-xl border h-12 font-medium bg-background/50 hover:bg-muted/50 transition-colors"
              onClick={handleGoogleSignIn}
              disabled={isLoading || googleLoading}
            >
              {googleLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <span className="inline-flex items-center gap-2.5">
                  <GoogleIcon />
                  Continue with Google
                </span>
              )}
            </Button>

            <p className="mt-3 text-center text-xs text-muted-foreground">
              By continuing you agree to the{" "}
              <Link to="/terms" className="underline hover:text-foreground">Terms</Link> and{" "}
              <Link to="/privacy" className="underline hover:text-foreground">Privacy Policy</Link>.
            </p>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <span className="relative flex justify-center">
                <span className="bg-card px-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">or</span>
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <motion.div variants={item} className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    className="pl-10 rounded-xl h-11 border focus-visible:ring-2 focus-visible:ring-primary/20"
                    disabled={isLoading}
                  />
                </div>
                {errors.email && (
                  <p className="text-sm text-destructive">{errors.email}</p>
                )}
              </motion.div>

              <motion.div variants={item} className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setErrors((prev) => ({ ...prev, password: undefined }));
                    }}
                    className="pl-10 pr-10 rounded-xl h-11 border focus-visible:ring-2 focus-visible:ring-primary/20"
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-sm text-destructive">{errors.password}</p>
                )}
              </motion.div>

              <motion.div variants={item}>
                <Button
                  type="submit"
                  className="w-full h-12 rounded-xl font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-200"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      {isLogin ? "Login" : "Create account"}
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </>
                  )}
                </Button>
              </motion.div>
            </form>

            <motion.div variants={item} className="mt-6 pt-6 border-t border-border text-center">
              <p className="text-sm text-muted-foreground">
                {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                <button
                  type="button"
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setErrors({});
                  }}
                  className="text-primary font-semibold hover:underline underline-offset-2"
                >
                  {isLogin ? "Sign up" : "Login"}
                </button>
              </p>
            </motion.div>
          </motion.div>

          <motion.div variants={item} className="mt-6 text-center">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground font-medium transition-colors"
            >
              <span aria-hidden>←</span> Back to Home
            </a>
          </motion.div>
        </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
