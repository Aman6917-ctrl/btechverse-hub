/** The first questions of every round are free for everyone; the rest need a paid plan. */
export const FREE_PER_ROUND = 3;
/** AI Mentor is free for now. To make it paid again, set this and MENTOR_FREE in server/ai-mentor.mjs to false. */
export const MENTOR_FREE: boolean = true;
export const isFreeQuestion = (index: number) => index < FREE_PER_ROUND;
