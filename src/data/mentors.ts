/**
 * Mentors list – yahan mentors ki details add/update karo.
 * Homepage pe sirf pehle 4 dikhte hain; full list /mentors page pe.
 * For guaranteed visible photos on live site: add images in public/mentors/ (e.g. suraj.jpg) and set image: "/mentors/suraj.jpg".
 */
// Mentor emails and phone numbers are NOT kept here: this file is public. See server/mentor-contacts.mjs.
export type Mentor = {
  name: string;
  role: string;
  expertise: string[];
  /** Experience (e.g. "5 years", "3+ years") – shown on mentor card */
  experience: string;
  image: string;
  available: boolean;
  price: string;
  /** Optional: LinkedIn profile URL */
  linkedin?: string;
};

export const mentors: Mentor[] = [
  {
    name: "Suraj Verma",
    role: "SDE-2 @ Innovapptive",
    expertise: ["Backend Development", "System Design", "SaaS Products", "REST APIs", "DSA", "Career Guidance"],
    experience: "4 years",
    image: "/mentors/suraj-verma.png",
    available: true,
    price: "Free",
  },
  {
    name: "Vijendra Shekhawat",
    role: "SDE-II @ Amazon",
    expertise: ["DSA", "System Design", "Backend Development", "Java & Spring Boot", "Distributed Systems", "Microservices"],
    experience: "5+ years",
    image: "/mentors/vijendra-shekhawat.png",
    available: true,
    price: "Free",
  },
  {
    name: "Tejas Sudhir Tapas",
    role: "Senior Product Manager @ Bhanzu (Ex-SDE)",
    expertise: ["Product Management", "SDE → PM Transition", "Product Strategy", "System Thinking", "Interview Prep", "Career Guidance"],
    experience: "5+ years",
    image: "/mentors/tejas-tapas.png",
    available: true,
    price: "Free",
  },
  {
    name: "Kagitha Rohit",
    role: "Software Engineer @ Zoomcar",
    expertise: ["Backend Development", "Java & Spring Boot", "REST APIs", "AWS", "Databases & SQL", "DSA"],
    experience: "5+ years",
    image: "/mentors/kagitha-rohit.png",
    available: true,
    price: "Free",
  },
  {
    name: "Shashank Sahay",
    role: "Behavioral & Employability Trainer | Mentor of Change (NITI Aayog)",
    expertise: ["Soft Skills", "Leadership", "Communication", "Emotional Intelligence", "Interview Prep", "Personal Branding"],
    experience: "12+ years",
    image: "/mentors/shashank-sahay.png",
    available: true,
    price: "Free",
  },
  {
    name: "Shikhar Sahu",
    role: "Software Engineer II @ Fivetran",
    expertise: ["Backend Systems", "Scalable Code", "Product-Based Companies", "Interview Prep", "Career Guidance", "DSA"],
    experience: "3+ years",
    image: "/mentors/shikhar-sahu.png",
    available: true,
    price: "Free",
  },
  {
    name: "Mrudul Vajpayee",
    role: "SDE-1 @ Juspay",
    expertise: ["Fintech Systems", "Backend Engineering", "System Design", "Functional Programming", "Interview Prep", "DSA"],
    experience: "3+ years",
    image: "/mentors/mrudul-vajpayee.png",
    available: true,
    price: "Free",
  },
  {
    name: "Mohammed Naveeduddin",
    role: "Principal Software Engineer @ Oracle",
    expertise: ["Enterprise Software", "SQL & Data Analysis", "Product-Based Companies", "Technical Problem Solving", "Career Guidance", "DSA"],
    experience: "12+ years",
    image: "/mentors/mohammed-naveeduddin.png",
    available: true,
    price: "Free",
  },
  {
    name: "Ramakant Chhangani",
    role: "Specialist Programmer (STG) @ Infosys",
    expertise: ["GenAI & LLMs", "RAG Applications", "LangChain", "Vector Databases", "System Design", "Backend Engineering", "Interview Prep", "Career Guidance"],
    experience: "3+ years",
    image: "/mentors/ramakant-chhangani.png",
    available: true,
    price: "Free",
  },
  {
    name: "Uma Mahesh",
    role: "Senior System Engineer @ IndiaMART",
    expertise: ["PostgreSQL", "Distributed Systems", "Data Engineering", "CDC Pipelines", "BigQuery", "Backend Architecture", "Interview Prep", "Career Guidance"],
    experience: "4+ years",
    image: "/mentors/uma-mahesh.png",
    available: true,
    price: "Free",
  },
  {
    name: "Smruti Ranjan Badatya",
    role: "Software Engineer @ eLitmus",
    expertise: ["Full-Stack Development", "Ruby on Rails", "React.js", "JavaScript & Node.js", "AWS", "Web Performance", "Interview Prep", "Career Guidance"],
    experience: "3+ years",
    image: "/mentors/smruti-badatya.png",
    available: true,
    price: "Free",
  },
  {
    name: "Rishabh Mittal",
    role: "Product Engineer @ DeltaX",
    expertise: ["Product Engineering", "Backend & Frontend Development", "Scalable Web Applications", "System Design Basics", "Product Thinking", "Startup & Product Workflows"],
    experience: "3+ years",
    image: "/mentors/rishabh-mittal.png",
    available: true,
    price: "Free",
  },
  {
    name: "G. Aditya Sharma",
    role: "Full Stack Developer @ TCS",
    expertise: ["Full-Stack Development", "Angular", "Node.js", "Oracle SQL", "REST APIs", "Agile Workflows", "Interview Prep", "Career Guidance"],
    experience: "3+ years",
    image: "",
    available: true,
    price: "Free",
  },
  {
    name: "Prathamesh Rajbhoj",
    role: "Software Engineer (SDE-2) @ Kickdrum",
    expertise: ["DSA", "Java & Spring Boot", "React.js", "REST APIs", "AWS", "Full-Stack Development", "Interview Prep", "Career Guidance"],
    experience: "2+ years",
    image: "",
    available: true,
    price: "Free",
  },
  {
    name: "Romil Mahajan",
    role: "Product Management Intern @ Adobe",
    expertise: [
      "Product Management",
      "Growth PM (Photoshop)",
      "Product Strategy & Prioritization",
      "DevOps & Cloud (AWS)",
      "Jenkins & CI/CD Automation",
      "Cost Optimization in Cloud",
    ],
    experience: "3+ years",
    image: "",
    available: true,
    price: "Free",
  },
  {
    name: "Kush Munot",
    role: "Software Development Engineer @ Amadeus Labs",
    expertise: ["Java & Spring Boot", "Full-Stack Development", "Open Source", "Internship Prep", "Backend Systems", "DSA"],
    experience: "2+ years",
    image: "",
    available: true,
    price: "Free",
  },
  {
    name: "Bhushan Madankar",
    role: "SWQAT Intern @ NVIDIA",
    expertise: [
      "React.js",
      "Python",
      "Linux",
      "Software Testing & QA",
      "Data Structures & Algorithms",
      "Team Leadership",
    ],
    experience: "1+ year",
    image: "",
    available: true,
    price: "Free",
  },
  {
    name: "Aarsh Gangulwar",
    role: "Engineering Intern @ Fam (Ex-Porter)",
    expertise: [
      "Android Development",
      "Mobile App Development",
      "Advanced DSA",
      "Startup Engineering",
      "Internship Prep",
      "Freelancing Guidance",
    ],
    experience: "1+ year",
    image: "",
    available: true,
    price: "Free",
  },
  {
    name: "Deepa Chaudhary",
    role: "Software Engineer Intern @ PharmEasy",
    expertise: [
      "Frontend Development",
      "React.js & UI",
      "Tailwind CSS & Styling",
      "DSA & Problem Solving",
      "Internship Prep",
      "Career Guidance",
    ],
    experience: "1+ year",
    image: "",
    available: true,
    price: "Free",
  },
  {
    name: "Sujal (Kartik) Tayade",
    role: "Software Engineer @ HCLTech | AWS Cloud Engineer",
    expertise: ["AWS Cloud Services", "Cloud Automation & DevOps", "CI/CD Pipelines", "SQL & Databases", "Java Backend Fundamentals", "Data Structures & Algorithms"],
    experience: "3+ years",
    image: "",
    available: true,
    price: "Free",
  },
];
