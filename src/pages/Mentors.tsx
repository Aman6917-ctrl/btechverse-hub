import { useState, useLayoutEffect, useEffect } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MentorCard } from "@/components/MentorCard";
import { BookSessionModal } from "@/components/BookSessionModal";
import { mentors } from "@/data/mentors";
import { usePlanAccess } from "@/lib/use-plan-access";
import type { Mentor } from "@/data/mentors";

function MentorItem({ mentor, access }: { mentor: Mentor; access: ReturnType<typeof usePlanAccess> }) {
  const [bookModalOpen, setBookModalOpen] = useState(false);
  return (
    <>
      <MentorCard
        mentor={mentor}
        paidOnly={access.paidOnly}
        hasPlan={access.hasPlan}
        onBook={() => mentor.available && setBookModalOpen(true)}
      />
      <BookSessionModal
        open={bookModalOpen}
        onOpenChange={(open) => {
          setBookModalOpen(open);
          if (!open) access.refresh();
        }}
        mentorName={mentor.name}
        mentorEmail={mentor.email}
        mentorWhatsapp={mentor.whatsapp}
      />
    </>
  );
}

function scrollToTop() {
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

export default function Mentors() {
  const access = usePlanAccess();
  useLayoutEffect(() => {
    scrollToTop();
    const t1 = setTimeout(scrollToTop, 0);
    const t2 = setTimeout(scrollToTop, 50);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    const t = setTimeout(scrollToTop, 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-28 pb-16 md:pt-32 md:pb-24 relative overflow-hidden">

        <div className="container relative">
          <div className="text-center mb-12">
            <span className="eyebrow">Mentors</span>
            <h1 className="section-title mt-4 mb-4 mx-auto max-w-3xl">
              Expert mentors from leading product companies.
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
              Book 1:1 sessions with engineers from Google, Microsoft, Amazon and more.
              Career guidance, interview prep, and placement advice—direct and actionable.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {mentors.map((mentor, index) => (
              <MentorItem key={`${mentor.name}-${index}`} mentor={mentor} access={access} />
            ))}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
