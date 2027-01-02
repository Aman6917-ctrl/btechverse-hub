import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { LoginRequiredModal } from "@/components/LoginRequiredModal";
import counts from "@/data/branch-counts.json";
import { SITE_NUMBERS } from "@/lib/site-numbers";
import { Reveal } from "@/components/motion/primitives";
import { cn } from "@/lib/utils";

const fileCounts: Record<string, number> = counts;
const countLabel = (code: string) => (fileCounts[code] ? `${fileCounts[code]} files` : "Coming soon");

const STICKERS = ["bg-[#ffe873]", "bg-[#cfe6ff]", "bg-[#ffd5d2]", "bg-[#d5f0c8]"];

const branches = [
  { name: "Computer Science", code: "CSE" },
  { name: "AI & Machine Learning", code: "AI/ML" },
  { name: "Data Science", code: "DS" },
  { name: "Cyber Security", code: "CS" },
  { name: "Electronics & Comm.", code: "ECE" },
  { name: "Electrical Engg.", code: "EE" },
  { name: "Mechanical Engg.", code: "ME" },
  { name: "Civil Engineering", code: "CE" },
];

export function BranchesSection() {
  const { user } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [redirectTo, setRedirectTo] = useState("/");
  const handleBranchClick = (e: React.MouseEvent, code: string) => {
    if (!user) {
      e.preventDefault();
      setRedirectTo(`/branch/${encodeURIComponent(code)}`);
      setShowLoginModal(true);
    }
  };

  return (
    <section id="branches" className="relative border-t border-border py-20 md:py-28">
      <div className="container">
        <Reveal className="section-header">
          <p className="-rotate-1 font-hand text-2xl text-primary">pick yours</p>
          <h2 className="section-title">Your notes, by branch</h2>
          <p className="section-lead">{SITE_NUMBERS.notes} notes, {SITE_NUMBERS.papers} previous year papers and {SITE_NUMBERS.ppts} presentations. Free, after you sign in.</p>
        </Reveal>

        {/* The name stickers that go on the front of a notebook. */}
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {branches.map((branch, index) => (
            <li key={branch.code}>
              <Reveal delay={(index % 4) * 0.06} y={16} className="h-full">
                <Link to={`/branch/${encodeURIComponent(branch.code)}`} onClick={(e) => handleBranchClick(e, branch.code)}
                  className={cn("group block h-full rounded-xl p-1.5 text-[#16234a] shadow-[2px_5px_12px_rgb(22_35_74/0.18)] transition-transform duration-200 hover:-translate-y-1 hover:-rotate-2", STICKERS[index % 4])}>
                  <span className="flex h-full flex-col rounded-lg border-2 border-[#16234a]/70 bg-white p-4">
                    <span className="flex justify-between text-xs font-semibold text-[#4a5578]">
                      <span>Subject notes</span>
                      <span className="font-mono">{branch.code}</span>
                    </span>
                    <span className="mt-3 flex-1 border-b border-[#16234a]/25 pb-2 font-display text-xl font-bold leading-tight">{branch.name}</span>
                    <span className="mt-2 flex items-center justify-between font-hand text-2xl text-[#1d55c4]">
                      {countLabel(branch.code)}
                      <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" />
                    </span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <LoginRequiredModal open={showLoginModal} onOpenChange={setShowLoginModal} redirect={redirectTo} />
    </section>
  );
}
