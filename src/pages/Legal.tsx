import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CONTACT_EMAIL } from "@/lib/contact";

type Section = { heading: string; body: string[] };
type Doc = { title: string; intro: string; sections: Section[] };

const UPDATED = "27 December 2026";

const docs: Record<"privacy" | "terms" | "refunds", Doc> = {
  privacy: {
    title: "Privacy Policy",
    intro: "This explains what Btechverse collects, why, and which services handle it.",
    sections: [
      {
        heading: "What we collect",
        body: [
          "Account: your email address, and your name and photo if you sign in with Google. Passwords are handled by Firebase Authentication and we never see them.",
          "Study rooms: room details, your display name and the chat messages you send. Other people in the room can see them.",
          "Mentor booking: the name, year, phone number, email and reason you enter. They are sent to the Btechverse team and the mentor you chose.",
          "AI Study Buddy: the messages you type, sent to an AI provider to generate the answer. Do not include private or sensitive information.",
          "Code practice: the JavaScript, TypeScript and Python you write runs in your browser and is not sent to us. Python itself is downloaded from jsDelivr the first time you run it. C, C++ and Java code, with its input, is sent to Wandbox (wandbox.org) to compile and run. If you switch AI Mentor on, your code, run results and questions are sent to our server and an AI provider (Google Gemini or Anthropic) to write hints and read them aloud. On a free AI plan the provider may use them to improve its products. Speaking a question uses your browser's speech service.",
          "DSA Sheet progress, revision marks and notes are kept in your browser and, while you are signed in, saved to our database so they follow you to other devices.",
          "If you buy a plan we email you a receipt, and a reminder a few days before it ends.",
          "Daily Challenge, readiness score and planner: your answers, streak and study hours are kept in your browser.",
          "Resume Analyzer: if you upload a resume, the PDF is sent through our server to Google Gemini to write suggestions. We do not store it. On a free AI plan Google may use it to improve its products.",
          "Paid plans: if you press “I'm interested”, your account email is sent to the Btechverse team. If you buy a plan, we keep your account email, the plan, the amount and the order and payment IDs. Card, UPI and bank details are entered with Razorpay and we never see them.",
          "Usage analytics: only if you allow it, which pages and features are used.",
        ],
      },
      {
        heading: "Services that process data for us",
        body: [
          "Google Firebase (sign in, database, analytics), Netlify (website), Render (server), Amazon Web Services (files), Anthropic, Google Gemini or OpenRouter (AI answers), Razorpay (payments), Wandbox (running C, C++ and Java), Resend (email) and Twilio (WhatsApp booking messages). Fonts load from Google Fonts.",
          "Video calls connect participants to each other, directly or through a relay server, so participants may be able to see each other's IP address.",
        ],
      },
      {
        heading: "Cookies and browser storage",
        body: [
          "We use browser storage to keep you signed in, cache study material and remember your choices. Analytics cookies are set only after you allow them. You can change that with “Cookie settings” in the footer.",
        ],
      },
      {
        heading: "Your choices",
        body: [
          "You can ask us for a copy of your data, a correction, or deletion of your account and data. We do not sell personal data.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms of Use",
    intro: "By using Btechverse you agree to these terms.",
    sections: [
      { heading: "Your account", body: ["Keep your login details safe. You are responsible for what happens on your account. If you are under 18, use Btechverse with a parent or guardian's permission."] },
      { heading: "Study material", body: ["Material is shared to help you study and may contain mistakes or be out of date. Check it against your university syllabus. Do not resell or republish it.", "If you own something posted here and want it removed, contact us."] },
      { heading: "AI answers and mentors", body: ["AI answers can be wrong. Verify anything important. Mentors share personal experience and we do not guarantee marks, internships or placements."] },
      { heading: "Acceptable use", body: ["Do not harass others, share illegal content, try to break or overload the service, or access other people's data. We may suspend accounts that do."] },
      { heading: "Changes and law", body: ["We may update the service and these terms. The date on this page shows the latest version. Indian law applies."] },
    ],
  },
  refunds: {
    title: "Refund Policy",
    intro: "These rules apply to paid mentorship plans.",
    sections: [
      {
        heading: "Full refund",
        body: [
          "If no session has been scheduled yet, you can ask for a full refund within 7 days of payment.",
        ],
      },
      {
        heading: "Missed or cancelled sessions",
        body: [
          "If the mentor cancels or does not join, you can choose a new time or a full refund.",
          "If you do not join and did not tell us at least 12 hours before the session, the session counts as used.",
        ],
      },
      {
        heading: "How refunds are paid",
        body: [
          "Approved refunds go back to the payment method you used, within 5 to 7 working days.",
          "To ask for a refund, contact us with your account email and payment ID.",
        ],
      },
    ],
  },
};

export default function Legal({ page }: { page: keyof typeof docs }) {
  const doc = docs[page];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container max-w-3xl pb-24 pt-32">
        <h1 className="font-display text-4xl font-semibold tracking-tight">{doc.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">Last updated {UPDATED}</p>
        <p className="mt-6 leading-relaxed">{doc.intro}</p>
        {doc.sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="text-xl font-semibold">{section.heading}</h2>
            {section.body.map((line) => (
              <p key={line} className="mt-3 leading-relaxed text-muted-foreground">
                {line}
              </p>
            ))}
          </section>
        ))}
        <section className="mt-10">
          <h2 className="text-xl font-semibold">Contact</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            {CONTACT_EMAIL ? (
              <a className="text-primary underline" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            ) : (
              <>
                Reach the team through the links in the{" "}
                <Link className="text-primary underline" to="/#about">
                  About section
                </Link>
                .
              </>
            )}
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
