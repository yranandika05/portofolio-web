// Frontend-only mock data for Yohanes Ranandika Kirana portfolio
// Keep this file framework-agnostic so it can be ported to Next.js easily

export const site = {
  name: "Yohanes Ranandika Kirana",
  title: "Junior Full Stack Developer | Web & Software Development",
  location: "Gießen, Hesse, Germany",
  email: "yohanesranandika@gmail.com",
  links: {
    github: "https://github.com/yranandika05",
    linkedin: "https://www.linkedin.com/in/yohanes-kirana-198a82252",
    cvUrl: "/cv/Lebenslauf_Kirana.pdf"
  }
};

export const about = {
  summary:
    "Motivated Informatics graduate (B.Sc., expected 12/2025) with practical experience in full-stack and web development through internship, working student role, and freelance projects. Strengths in TypeScript, React/Next.js, Node.js, Go, and test automation with Cypress. Strong problem-solving and teamwork skills, high willingness to learn and take initiative. Seeking a junior software engineer role to build innovative, efficient applications and grow in modern web & software development.",
};

export const skills = [
  {
    group: "Frontend",
    items: ["React", "Next.js", "Remix.run", "Angular", "Svelte", "Tailwind CSS"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express", "Go (gRPC)", "Supabase", "PostgreSQL", "MySQL"],
  },
  {
    group: "Testing / Tools",
    items: ["Cypress", "Docker", "Git", "Postman", "Vercel"],
  },
  {
    group: "Languages",
    items: ["JavaScript/TypeScript", "Go", "Java", "C", "Python", "Dart"],
  },
  {
    group: "Others",
    items: ["Firebase", "Nginx"],
  },
];

export const experience = {
  roles: [
    {
      title: "Freelance Software Developer",
      org: "Questlab Indonesia",
      period: "Jan 2025 – May 2025",
      bullets: [
        "Built a Master-Account System: branch management, product/ads management, automated WhatsApp notifications.",
        "Frontend with Next.js."
      ],
    },
    {
      title: "Working Student & Intern",
      org: "WeAreGroup GmbH",
      period: "May 2024 – Jan 2025",
      bullets: [
        "Internship (05/2024–09/2024): Master-Account solution (Frontend Remix.run, Backend Go/gRPC), Cypress test automation, international project team.",
        "Working Student (10/2024–01/2025): Improved E2E testing with Cypress; implemented complex features in Remix.run & Go/gRPC; Agile Scrum (planning, code reviews).",
      ],
    },
  ],
  education: [
    {
      name: "B.Sc. Informatics — THM",
      period: "Sep 2020 – Dec 2025",
      details:
        "Focus: Web & Software Development; Bachelor’s thesis: Performance comparison of Client- and Server-Side Rendering and their impact on UX; GPA 2.3",
    },
    {
      name: "Studienkolleg — Hochschule Zittau-Görlitz",
      period: "2019–2020",
      details: "Final grade 1.8",
    },
    {
      name: "Oberschule — Sedes Sapientiae, Semarang",
      period: "2015–2018",
      details: "",
    },
  ],
  certifications: [
    "The Complete Web Development Bootcamp — Udemy (Angela Yu)",
    "Complete AI Engineer Training (2024) — Udemy (365 Careers)",
    "Fundamentals of Coding Certificate (FDCC) — Code Institute, 2023",
    "React, Next.js, TypeScript, Testing, Deployment (Udemy)",
  ],
};

export const projects = [
  {
    slug: "bachelor-thesis-csr-ssr-2025",
    title: "Bachelor Thesis Project — CSR vs SSR Performance Comparison",
    year: 2025,
    status: "Active",
    category: "Full-stack",
    summary:
      "Four web apps on Vercel + shared Supabase backend to compare CSR vs SSR performance across network profiles, including automated test runs.",
    techStack: ["Next.js/React", "Vite", "Supabase/PostgreSQL", "Tailwind", "Docker", "Cypress"],
    responsibilities: [
      "Architected CSR and SSR variants and test harness",
      "Implemented performance metrics collection",
      "Automated test runs across profiles",
    ],
    keyChallenges: [
      "Ensuring fair comparison across deployments",
      "Stabilizing metrics under varying network conditions",
    ],
    whatILearned: [
      "Deep understanding of rendering trade-offs",
      "Practical CI setup for perf testing",
    ],
    links: {
      repoUrl: "",
      demoUrl: "",
    },
    images: [
      "https://picsum.photos/seed/thesis/800/500",
    ],
  },
  {
    slug: "master-account-questlab-2025",
    title: "Master Account System — Client Project",
    year: 2025,
    status: "Client-only",
    category: "Full-stack",
    summary:
      "Branch management, product/ads management, automated WhatsApp notifications. Frontend with Next.js.",
    techStack: ["Next.js", "TypeScript", "Supabase", "Tailwind"],
    responsibilities: [
      "Feature implementation and integration",
      "Access control and branch scoping",
    ],
    keyChallenges: ["Client data privacy and deployment constraints"],
    whatILearned: ["Client communication and delivery cadence"],
    links: {
      repoUrl: "",
      demoUrl: "",
    },
    images: ["https://picsum.photos/seed/questlab/800/500"],
  },
  {
    slug: "event-cost-manager-2023",
    title: "Event & Group Cost Manager",
    year: 2023,
    status: "Archived",
    category: "Frontend",
    summary:
      "Cross-platform app to organize events and manage shared bills.",
    techStack: ["Flutter (Dart)", "Firebase"],
    responsibilities: ["App architecture", "Core feature development"],
    keyChallenges: ["Real-time sync", "Mobile performance"],
    whatILearned: ["Cross-platform trade-offs"],
    links: {
      repoUrl: "",
      demoUrl: "",
    },
    images: ["https://picsum.photos/seed/event/800/500"],
  },
  {
    slug: "student-grade-webapp-2022",
    title: "Student Grade Management Web App",
    year: 2022,
    status: "Archived",
    category: "Full-stack",
    summary:
      "Student grade management and simulation tool.",
    techStack: ["Angular", "Django", "PostgreSQL", "Bootstrap", "Nginx"],
    responsibilities: ["Frontend Angular", "Backend APIs"],
    keyChallenges: ["Role-based access", "Deployment"],
    whatILearned: ["Monolith orchestration"],
    links: {
      repoUrl: "",
      demoUrl: "",
    },
    images: ["https://picsum.photos/seed/grades/800/500"],
  },
  {
    slug: "ecommerce-chat-fav-2022",
    title: "E-Commerce with Chat & Favorites",
    year: 2022,
    status: "Archived",
    category: "Frontend",
    summary:
      "Online marketplace with chat, wishlist, and cart.",
    techStack: ["Angular", "TypeORM", "SQLite"],
    responsibilities: ["UI implementation", "Chat module"],
    keyChallenges: ["State management", "Search and filters"],
    whatILearned: ["Complex UI patterns"],
    links: {
      repoUrl: "",
      demoUrl: "",
    },
    images: ["https://picsum.photos/seed/shop/800/500"],
  },
];

// Utility: In-memory search helper (mocked)
export function searchProjectsByCategory(category) {
  if (!category || category === "All") return projects;
  return projects.filter(p => p.category === category);
}

// Frontend-only mock submit (stores messages to localStorage)
export async function mockSubmitContact(payload) {
  const key = "contactSubmissions";
  const prior = JSON.parse(localStorage.getItem(key) || "[]");
  const entry = { id: `${Date.now()}` , ...payload, createdAt: new Date().toISOString() };
  prior.push(entry);
  localStorage.setItem(key, JSON.stringify(prior));
  // simulate delay
  await new Promise(res => setTimeout(res, 700));
  return { ok: true, id: entry.id };
}
