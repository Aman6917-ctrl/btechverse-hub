import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookSessionModal } from "@/components/BookSessionModal";
import { LoginRequiredModal } from "@/components/LoginRequiredModal";
import { useAuth } from "@/contexts/AuthContext";
import { mentors as allMentors } from "@/data/mentors";
import { MentorCard } from "@/components/MentorCard";
import { usePlanAccess } from "@/lib/use-plan-access";

const mentors = allMentors.slice(0, 4);

export function MentorsSection() {
  const { user } = useAuth();
  const { paidOnly, hasPlan, refresh } = usePlanAccess();
  const [bookModalMentor, setBookModalMentor] = useState<string | null>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);

  return (
    <section id="mentors" className="border-t border-border bg-muted/40 py-20 md:py-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="section-header"
        >
          <span className="eyebrow">Mentors</span>
          <h2 className="section-title mt-4">Learn from engineers who&apos;ve <span className="font-serif font-normal italic">been there.</span></h2>
          <p className="section-lead">
            Book 1:1 sessions with engineers from Google, Microsoft, Amazon and more. Career guidance, interview prep and placement advice, direct and actionable.
          </p>
        </motion.div>

        {/* Mentors Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {mentors.map((mentor, index) => (
            <motion.div
              key={mentor.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: index * 0.06, duration: 0.4 }}
              className="h-full"
            >
              <MentorCard
                mentor={mentor}
                paidOnly={paidOnly}
                hasPlan={hasPlan}
                onBook={() => {
                  if (!mentor.available) return;
                  if (!user) {
                    setShowLoginModal(true);
                    return;
                  }
                  setBookModalMentor(mentor.name);
                }}
              />
            </motion.div>
          ))}
        </div>

        <BookSessionModal
          open={!!bookModalMentor}
          onOpenChange={(open) => {
            if (open) return;
            setBookModalMentor(null);
            refresh();
          }}
          mentorName={bookModalMentor ?? ""}
          mentorEmail={allMentors.find((m) => m.name === bookModalMentor)?.email}
          mentorWhatsapp={allMentors.find((m) => m.name === bookModalMentor)?.whatsapp}
        />

        <LoginRequiredModal
          open={showLoginModal}
          onOpenChange={setShowLoginModal}
          redirect="/mentors"
        />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 flex justify-center"
        >
          <Button variant="outline" size="lg" asChild>
            <Link to="/mentors">
              View all {allMentors.length} mentors
              <ArrowRight />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
