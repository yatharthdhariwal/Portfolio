export interface Project {
  title: string;
  tech: string;
  description: string;
  /**
   * Paste your live project URL or GitHub repo URL here (e.g. "https://docuintel.vercel.app").
   * Leave as "" (empty string) to show a "Link coming soon" toast when clicked.
   */
  url: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  institution: string;
  location?: string;
  degree: string;
  period: string;
  coursework?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

export const portfolioData = {
  personal: {
    name: "Yatharth Dhariwal",
    initials: "YD",
    headline: "Hi, I am Yatharth Dhariwal",
    subtitle:
      "AI/ML Engineer & Full-Stack Developer. I build apps that understand images and documents.",
    resumeUrl: "/resume.pdf",
    seoTitle: "Yatharth Dhariwal | AI/ML & Full-Stack Developer",
    seoDescription:
      "Portfolio of Yatharth Dhariwal — AI/ML Engineer and Full-Stack Developer building AI-powered applications that understand images and documents.",
  },

  /**
   * PROJECTS (UNO Deck Cards)
   * Add, edit, or reorder projects here. The UNO deck and fan layout adapt automatically.
   * To add a project link later, simply paste the URL into the `url` field below.
   */
  projects: [
    {
      title: "DocuIntel: Document Analysis Platform",
      tech: "Python, FastAPI, React, TypeScript, FAISS, SQLAlchemy",
      description:
        "Upload PDF, Word, Excel, PowerPoint or image documents and get a summary, document type, and key details (names, dates, amounts). OCR for scanned pages. Chat with the document and see the page number each answer came from (FAISS + BM25 search). Also has document comparison, charts dashboard, PDF/Word report download, secure login, automated tests and Docker setup.",
      url: "", // <-- Paste Project 1 link here
    },
    {
      title: "SkinAI: Skin Problem Checker",
      tech: "Python, FastAPI, Pydantic, AI Vision Model",
      description:
        "Upload skin photos and get the 3 most likely skin conditions with reasons. Rejects blurry or dark photos, warns about serious cases that need a doctor, asks follow-up questions to improve results, gives a downloadable PDF report and a progress tracker to compare photos over time.",
      url: "", // <-- Paste Project 2 link here
    },
    {
      title: "Cafe Ordering Platform",
      tech: "Next.js, TypeScript, Prisma, Razorpay",
      description:
        "Customers scan a table QR code, log in with phone OTP, order from the menu and pay online. Staff dashboard for live orders and menu editing, with each cafe seeing only its own data. Prices are calculated on the server so they can't be tampered with. Automated tests cover payments, pricing, OTP and data separation.",
      url: "", // <-- Paste Project 3 link here
    },
    {
      title: "Apocalypse: Clothing Store Website",
      tech: "Next.js, Tailwind CSS, Prisma, PostgreSQL, Razorpay",
      description:
        "Full online clothing store with product pages, cart, wishlist and checkout. Login with email or Google, Razorpay payments, an admin page, and deployment prepared for Render with PostgreSQL.",
      url: "", // <-- Paste Project 4 link here
    },
    {
      title: "PROJECT 5 NAME",
      tech: "PROJECT 5 TECH",
      description: "PROJECT 5 DESCRIPTION",
      url: "", // <-- Paste Project 5 link here
    },
    {
      title: "PROJECT 6 NAME",
      tech: "PROJECT 6 TECH",
      description: "PROJECT 6 DESCRIPTION",
      url: "", // <-- Paste Project 6 link here
    },
  ] satisfies Project[],

  about: {
    bio: "B.Tech student in Computer Science and Engineering (AI & ML) who builds AI-powered apps and complete full-stack products. I plan, build and test every project on my own.",
    competencies: [
      "Machine Learning and Computer Vision",
      "Full-Stack Development",
      "API Development (FastAPI, Next.js)",
      "Payments and Login Systems (Razorpay, phone OTP)",
      "Testing and Reliability",
      "Independent Ownership",
    ],
  },

  skills: [
    {
      category: "Languages",
      items: ["Python", "TypeScript", "JavaScript", "SQL"],
    },
    {
      category: "AI/ML",
      items: ["Pydantic", "AI Vision Model APIs", "NLP", "OCR", "FAISS"],
    },
    {
      category: "Web",
      items: ["FastAPI", "Next.js", "React", "Tailwind CSS"],
    },
    {
      category: "Database and Tools",
      items: [
        "Prisma",
        "PostgreSQL",
        "SQLite",
        "Git/GitHub",
        "Razorpay",
        "Vitest",
        "Docker",
      ],
    },
    {
      category: "Cloud",
      items: ["Microsoft Azure"],
    },
  ] satisfies SkillGroup[],

  education: [
    {
      institution:
        "Manav Rachna International Institute of Research and Studies",
      location: "Faridabad, Haryana",
      degree: "B.Tech in CSE (AI & ML)",
      period: "2023 – 2027 (Expected)",
      coursework: "Artificial Intelligence, Machine Learning",
    },
    {
      institution: "Jaycees Public School",
      degree: "CBSE Class XII",
      period: "2023",
    },
    {
      institution: "Jaycees Public School",
      degree: "CBSE Class X",
      period: "2021",
    },
  ] satisfies EducationItem[],

  certifications: [
    {
      title: "GenAI Powered Data Analytics Job Simulation",
      issuer: "Tata Group (via Forage)",
      date: "October 2026",
    },
    {
      title: "Microsoft Certified: Azure Data Scientist Associate (DP-100)",
      issuer: "Microsoft",
      date: "June 2026",
    },
    {
      title: "Microsoft Certified: Azure AI Fundamentals (AI-900)",
      issuer: "Microsoft",
      date: "2025",
    },
    {
      title: "Database Management System",
      issuer: "Infosys Springboard",
      date: "April 2025",
    },
  ] satisfies CertificationItem[],

  contact: {
    location: "New Delhi, DL",
    phone: "+91 9149252376",
    phoneHref: "tel:+919149252376",
    email: "yatharth.dhariwal24@gmail.com",
    emailHref: "mailto:yatharth.dhariwal24@gmail.com",
    github: "https://github.com/yatharthdhariwal",
    linkedin: "https://www.linkedin.com/in/yatharth-dhariwal-343061208",
  },
};
