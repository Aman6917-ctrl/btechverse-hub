import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookSessionModal } from "@/components/BookSessionModal";
import { LoginRequiredModal } from "@/components/LoginRequiredModal";
import { useAuth } from "@/contexts/AuthContext";
import { mentors as allMentors } from "@/data/mentors";
import { getMentorImageUrl } from "@/lib/mentor-image";
import { usePlanAccess } from "@/lib/use-plan-access";

const mentors = allMentors.slice(0, 4);

export function MentorsSection() {
  const { user } = useAuth();
  const { paidOnly, hasPlan, refresh } = usePlanAccess();
  const [bookModalMentor, setBookModalMentor] = useState<string | null>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);

  return (
    <section id="mentors" className="border-t border-foreground/15 py-20 md:py-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="section-header mx-auto text-center [&_.section-lead]:mx-auto"
        >
          <h2 className="section-title">Seniors who <span className="marker">got in</span></h2>
          <p className="section-lead">
            Book 1:1 sessions with engineers from Amazon, Oracle, Adobe and more. Resume, interviews and placement advice, direct and actionable. One session comes with the Pro plan.
          </p>
        </motion.div>

        {/* Photographs stuck in the notebook */}
        <ul className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {mentors.map((mentor, index) => {
            const [role, company] = mentor.role.split("@").map((part) => part.trim());
            const locked = mentor.available && paidOnly && !hasPlan;
            const tilt = [-2.5, 1.5, -1, 2.5][index % 4];
            return (
              <motion.li key={mentor.name} initial={{ opacity: 0, y: 30, rotate: tilt * 3 }} whileInView={{ opacity: 1, y: 0, rotate: tilt }} whileHover={{ rotate: 0, y: -8 }}
                viewport={{ once: true, margin: "-40px" }} transition={{ type: "spring", stiffness: 160, damping: 17 }}
                className="tape mx-auto flex w-full max-w-[18rem] flex-col bg-white p-3 pb-4 text-[#16234a] shadow-[2px_8px_22px_rgb(22_35_74/0.22)]">
                <img src={getMentorImageUrl(mentor.image)} alt={mentor.name} loading="lazy" referrerPolicy="no-referrer" className="aspect-square w-full bg-[#e8e4d8] object-cover" />
                <h3 className="mt-3 text-center font-hand text-3xl font-bold leading-none">{mentor.name}</h3>
                <p className="mt-2 line-clamp-2 min-h-[2.5rem] text-center text-sm leading-snug text-[#4a5578]">
                  {role}
                  {company && <span className="font-semibold text-[#16234a]"> at {company}</span>}
                </p>
                <p className="mb-4 text-center font-hand text-xl text-[#1d55c4]">{mentor.experience} of experience</p>
                {locked ? (
                  <Button className="mt-auto w-full" asChild>
                    <Link to="/#pricing">Get a plan to book</Link>
                  </Button>
                ) : (
                  <Button className="mt-auto w-full" variant={mentor.available ? "default" : "outline"} disabled={!mentor.available}
                    onClick={() => {
                      if (!user) return setShowLoginModal(true);
                      setBookModalMentor(mentor.name);
                    }}>
                    {mentor.available ? "Book session" : "Busy right now"}
                  </Button>
                )}
              </motion.li>
            );
          })}
        </ul>

        <BookSessionModal
          open={!!bookModalMentor}
          onOpenChange={(open) => {
            if (open) return;
            setBookModalMentor(null);
            refresh();
          }}
          mentorName={bookModalMentor ?? ""}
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
