import { Suspense, lazy, useEffect, useLayoutEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { AnalyticsConsent } from "@/components/AnalyticsConsent";
import { ProgressSync } from "@/components/ProgressSync";
import { wakeApi } from "@/lib/wake-api";

// Each page is downloaded only when it is visited.
const Auth = lazy(() => import("./pages/Auth"));
const AuthCallback = lazy(() => import("./pages/AuthCallback"));
const BranchMaterials = lazy(() => import("./pages/BranchMaterials"));
const Mentors = lazy(() => import("./pages/Mentors"));
const NoteViewPage = lazy(() => import("./pages/NoteViewPage"));
const InterviewPrep = lazy(() => import("./pages/InterviewPrep"));
const DsaSheet = lazy(() => import("./pages/DsaSheet"));
const Certificate = lazy(() => import("./pages/Certificate"));
const MyPlan = lazy(() => import("./pages/MyPlan"));
const DailyChallenge = lazy(() => import("./pages/DailyChallenge"));
const Readiness = lazy(() => import("./pages/Readiness"));
const CompanyPrep = lazy(() => import("./pages/CompanyPrep"));
const Planner = lazy(() => import("./pages/Planner"));
const ResumeAnalyzer = lazy(() => import("./pages/ResumeAnalyzer"));
const InterviewPrepQuestions = lazy(() => import("./pages/InterviewPrepQuestions"));
const DsaPracticePage = lazy(() => import("./pages/DsaPracticePage"));
const SqlPracticePage = lazy(() => import("./pages/SqlPracticePage"));
const UploadPage = lazy(() => import("./pages/UploadPage"));
const Legal = lazy(() => import("./pages/Legal"));
const PublicSubjects = lazy(() => import("./pages/PublicSubjects"));
const StudyRoomHub = lazy(() => import("./pages/StudyRoomHub"));
const StudyRoomSession = lazy(() => import("./pages/StudyRoomSession"));
const StudyRoomMeeting = lazy(() => import("./pages/StudyRoomMeeting"));

const queryClient = new QueryClient();

function DisableScrollRestoration() {
  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);
  return null;
}

function ScrollToTopOnMentors() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    if (pathname !== "/mentors") return;
    const scrollTop = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };
    scrollTop();
    const id = setTimeout(scrollTop, 0);
    const rafId = requestAnimationFrame(scrollTop);
    return () => {
      clearTimeout(id);
      cancelAnimationFrame(rafId);
    };
  }, [pathname]);
  return null;
}

const App = () => {
  useEffect(() => wakeApi(), []);
  return (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <ProgressSync />
        <Toaster />
        <Sonner />
        <BrowserRouter
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <DisableScrollRestoration />
          <ScrollToTopOnMentors />
          <AnalyticsConsent />
          <Suspense fallback={<div className="min-h-screen bg-background" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/auth/callback" element={<AuthCallback />} />
            <Route path="/branch/:code" element={<ProtectedRoute><BranchMaterials /></ProtectedRoute>} />
            <Route path="/mentors" element={<ProtectedRoute><Mentors /></ProtectedRoute>} />
            <Route path="/view" element={<ProtectedRoute><NoteViewPage /></ProtectedRoute>} />
            <Route path="/interview-prep" element={<ProtectedRoute><InterviewPrep /></ProtectedRoute>} />
            <Route path="/interview-prep/:company/dsa/practice/:questionIndex" element={<ProtectedRoute><DsaPracticePage /></ProtectedRoute>} />
            <Route path="/interview-prep/:company/sql/practice/:questionIndex" element={<ProtectedRoute><SqlPracticePage /></ProtectedRoute>} />
            <Route path="/interview-prep/:company/:type" element={<ProtectedRoute><InterviewPrepQuestions /></ProtectedRoute>} />
            <Route path="/dsa-sheet" element={<ProtectedRoute><DsaSheet /></ProtectedRoute>} />
            <Route path="/dsa-sheet/practice/:questionIndex" element={<ProtectedRoute><DsaPracticePage /></ProtectedRoute>} />
            <Route path="/dsa-sheet/premium" element={<ProtectedRoute><DsaSheet key="premium" premium /></ProtectedRoute>} />
            <Route path="/dsa-sheet/premium/practice/:questionIndex" element={<ProtectedRoute><DsaPracticePage /></ProtectedRoute>} />
            <Route path="/certificate" element={<ProtectedRoute><Certificate /></ProtectedRoute>} />
            <Route path="/my-plan" element={<ProtectedRoute><MyPlan /></ProtectedRoute>} />
            <Route path="/daily" element={<ProtectedRoute><DailyChallenge /></ProtectedRoute>} />
            <Route path="/readiness" element={<ProtectedRoute><Readiness /></ProtectedRoute>} />
            <Route path="/company-prep" element={<ProtectedRoute><CompanyPrep /></ProtectedRoute>} />
            <Route path="/planner" element={<ProtectedRoute><Planner /></ProtectedRoute>} />
            <Route path="/resume" element={<ProtectedRoute><ResumeAnalyzer /></ProtectedRoute>} />
            <Route path="/upload" element={<ProtectedRoute><UploadPage /></ProtectedRoute>} />
            <Route path="/notes" element={<PublicSubjects />} />
            <Route path="/notes/:subject" element={<PublicSubjects />} />
            <Route path="/privacy" element={<Legal page="privacy" />} />
            <Route path="/terms" element={<Legal page="terms" />} />
            <Route path="/refund-policy" element={<Legal page="refunds" />} />
            <Route path="/study" element={<StudyRoomHub />} />
            <Route path="/study/room/:roomId/meeting" element={<ProtectedRoute><StudyRoomMeeting /></ProtectedRoute>} />
            <Route path="/study/room/:roomId/voice" element={<Navigate to="../meeting" replace />} />
            <Route path="/study/room/:roomId" element={<ProtectedRoute><StudyRoomSession /></ProtectedRoute>} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
  );
};

export default App;
