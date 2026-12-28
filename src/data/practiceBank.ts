/** Original aptitude and Core CS questions for the Daily Challenge. `answer` is the index of the right option. */
export type Mcq = { id: string; topic: string; q: string; options: string[]; answer: number; why: string };

type Row = [string, string, string[], number, string];
const build = (prefix: string, rows: Row[]): Mcq[] => rows.map(([topic, q, options, answer, why], i) => ({ id: `${prefix}${i + 1}`, topic, q, options, answer, why }));

export const APTITUDE: Mcq[] = build("apt", [
  ["Quantitative", "A price rises by 20% and then falls by 20%. What is the net change?", ["No change", "4% decrease", "4% increase", "2% decrease"], 1, "1.2 × 0.8 = 0.96, so it is 4% lower."],
  ["Logical", "What comes next: 2, 6, 12, 20, 30, ?", ["36", "40", "42", "44"], 2, "The gaps are 4, 6, 8, 10, so the next gap is 12."],
  ["Verbal", "Choose the word closest in meaning to 'concise'.", ["Brief", "Vague", "Lengthy", "Harsh"], 0, "Concise means short and clear."],
  ["Quantitative", "A can finish a job in 12 days and B in 24 days. Together they take:", ["6 days", "8 days", "9 days", "18 days"], 1, "1/12 + 1/24 = 1/8 of the job per day."],
  ["Logical", "If CAT is written as DBU, how is DOG written?", ["EPH", "CNF", "EPF", "FQI"], 0, "Each letter moves one step forward."],
  ["Verbal", "Pick the correct sentence.", ["He don't like tea.", "He doesn't likes tea.", "He doesn't like tea.", "He not like tea."], 2, "'Doesn't' takes the base verb."],
  ["Quantitative", "A train 150 m long runs at 54 km/h. How long does it take to pass a pole?", ["8 s", "10 s", "12 s", "15 s"], 1, "54 km/h = 15 m/s, and 150 / 15 = 10 s."],
  ["Logical", "Pointing to a man, a woman says, 'His mother is the only daughter of my mother.' How is the woman related to the man?", ["Sister", "Aunt", "Mother", "Grandmother"], 2, "The only daughter of her mother is the woman herself."],
  ["Verbal", "Choose the opposite of 'scarce'.", ["Rare", "Abundant", "Costly", "Small"], 1, "Scarce means in short supply."],
  ["Quantitative", "The average of 5 numbers is 18. One number is removed and the average becomes 16. The removed number is:", ["20", "24", "26", "28"], 2, "5 × 18 − 4 × 16 = 26."],
  ["Logical", "All roses are flowers. Some flowers fade fast. Which must be true?", ["All roses fade fast", "Some roses fade fast", "No rose fades fast", "Every rose is a flower"], 3, "Only the first statement says anything certain about roses."],
  ["Quantitative", "Simple interest on ₹5,000 at 8% a year for 3 years is:", ["₹400", "₹1,000", "₹1,200", "₹1,500"], 2, "5000 × 8 × 3 / 100 = 1200."],
  ["Logical", "A man walks 3 km north and then 4 km east. How far is he from the start?", ["5 km", "7 km", "1 km", "12 km"], 0, "The square root of 3² + 4² is 5."],
  ["Verbal", "Fill in: She has been working here ___ 2022.", ["for", "from", "since", "by"], 2, "'Since' is used with a starting point."],
  ["Quantitative", "Two coins are tossed. The chance of getting at least one head is:", ["1/4", "1/2", "3/4", "1"], 2, "Only tail-tail has no head: 1 − 1/4."],
]);

export const TECHNICAL: Mcq[] = build("tech", [
  ["DBMS", "Which normal form removes partial dependency on a composite key?", ["1NF", "2NF", "3NF", "BCNF"], 1, "2NF requires every non-key column to depend on the whole key."],
  ["Operating Systems", "Which of these is NOT one of the four conditions for deadlock?", ["Mutual exclusion", "Hold and wait", "Preemption", "Circular wait"], 2, "The condition is NO preemption."],
  ["Computer Networks", "Which layer of the OSI model does a router mainly work at?", ["Data link", "Network", "Transport", "Session"], 1, "Routers forward packets using IP addresses."],
  ["OOPs", "Choosing an overridden method by the object's type at run time is:", ["Overloading", "Encapsulation", "Dynamic polymorphism", "Abstraction"], 2, "The call is bound at run time."],
  ["DBMS", "Which ACID property means a transaction happens completely or not at all?", ["Atomicity", "Consistency", "Isolation", "Durability"], 0, "Atomicity allows no half-done transaction."],
  ["Operating Systems", "Threads of the same process share:", ["Stack", "Registers", "Heap memory", "Program counter"], 2, "Each thread has its own stack and registers."],
  ["Computer Networks", "Which protocol is connectionless?", ["TCP", "UDP", "FTP", "SMTP"], 1, "UDP sends without setting up a connection."],
  ["OOPs", "Hiding internal data and exposing it through methods is called:", ["Inheritance", "Encapsulation", "Overloading", "Composition"], 1, "That is encapsulation."],
  ["DBMS", "Which SQL clause filters groups after GROUP BY?", ["WHERE", "HAVING", "ORDER BY", "DISTINCT"], 1, "WHERE filters rows before grouping."],
  ["Operating Systems", "Which scheduling algorithm can starve long processes?", ["FCFS", "Round Robin", "Shortest Job First", "FIFO"], 2, "A steady stream of short jobs keeps long ones waiting."],
  ["Computer Networks", "What does DNS do?", ["Encrypts traffic", "Maps names to IP addresses", "Assigns MAC addresses", "Routes packets"], 1, "DNS resolves domain names."],
  ["OOPs", "An abstract class:", ["Cannot have methods", "Cannot be instantiated directly", "Cannot be inherited", "Must have only static fields"], 1, "It is meant to be extended."],
  ["DBMS", "An index on a column mainly speeds up:", ["Reads that search by that column", "Every insert", "Schema changes", "Backups"], 0, "Indexes help lookups and add a little cost to writes."],
  ["Operating Systems", "Thrashing happens when:", ["The CPU overheats", "The system spends most time swapping pages", "Two threads share memory", "A disk is full"], 1, "Too little memory causes constant page faults."],
  ["Computer Networks", "The default port for HTTPS is:", ["21", "25", "80", "443"], 3, "HTTP uses 80 and HTTPS uses 443."],
]);
