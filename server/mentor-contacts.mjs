/**
 * Mentor emails and WhatsApp numbers. They are private, so they are never in the code:
 * the server reads MENTOR_CONTACTS (JSON), or server/mentor-contacts.local on a developer's machine.
 */
import { readFileSync } from "fs";

const LOCAL_FILE = new URL("./mentor-contacts.local", import.meta.url);

export function contactFor(mentorName, env = process.env) {
  try {
    const all = JSON.parse(env.MENTOR_CONTACTS || readFileSync(LOCAL_FILE, "utf-8"));
    return (Object.hasOwn(all, mentorName) && all[mentorName]) || {};
  } catch {
    return {}; // the request still reaches the team
  }
}
