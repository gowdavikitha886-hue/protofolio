export const profile = {
  name: "Vikitha A S",
  role: "Computer Science Student · AI & Machine Learning",
  tagline: "Building intelligent systems, one model at a time.",
  location: "Bengaluru, India",
  email: "gowdavikitha886@gmail.com",
  github: "https://github.com/gowdavikitha886-hue",
  githubLabel: "github.com/gowdavikitha886-hue",
  linkedin: "https://www.linkedin.com/in/vikitha-gowda-7420b62ba",
  linkedinLabel: "linkedin.com/in/vikitha-gowda-7420b62ba",
  resumeUrl: "/resume.pdf",
  avatar: "/profile.svg",
  availability: "Open to internships & collaborations"
};

export const stats = [
  { label: "Projects built", value: 16, suffix: "+" },
  { label: "Hackathons", value: 4, suffix: "+" },
  { label: "Internship", value: 1, suffix: "" },
  { label: "Technologies", value: 10, suffix: "+" }
];

export const skills = [
  {
    group: "AI / ML",
    tone: "cyan",
    items: [
      { name: "Python", level: 92 },
      { name: "scikit-learn", level: 86 },
      { name: "pandas / NumPy", level: 88 },
      { name: "TensorFlow", level: 78 },
      { name: "PyTorch", level: 74 },
      { name: "NLP", level: 76 }
    ]
  },
  {
    group: "Frontend",
    tone: "magenta",
    items: [
      { name: "React", level: 84 },
      { name: "JavaScript", level: 85 },
      { name: "HTML / CSS", level: 90 },
      { name: "Tailwind CSS", level: 80 },
      { name: "Framer Motion", level: 72 },
      { name: "Responsive UI", level: 88 }
    ]
  },
  {
    group: "Backend & Data",
    tone: "amber",
    items: [
      { name: "Node.js", level: 78 },
      { name: "Flask", level: 82 },
      { name: "REST APIs", level: 84 },
      { name: "MongoDB", level: 76 },
      { name: "MySQL", level: 80 },
      { name: "SQLite", level: 78 }
    ]
  },
  {
    group: "Tools & Design",
    tone: "cyan",
    items: [
      { name: "Git / GitHub", level: 88 },
      { name: "VS Code", level: 92 },
      { name: "Jupyter / Colab", level: 86 },
      { name: "Figma", level: 74 },
      { name: "Linux", level: 70 },
      { name: "Postman", level: 82 }
    ]
  }
];

export const projects = [
  {
    id: "ecommerce",
    title: "E-Commerce Website",
    short: "E-COMMERCE",
    year: "2026",
    image: "/projects/project-9.svg",
    description:
      "A full-featured online store with product catalogue, search and filters, cart and checkout, authentication, order history and an admin dashboard.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    link: profile.github,
    demo: profile.github
  },
  {
    id: "student-predictor",
    title: "Student Performance Predictor",
    short: "PERF. PREDICTOR",
    year: "2026",
    image: "/projects/project-10.svg",
    description:
      "An ML web app that predicts student performance from attendance, study habits and past scores, with visualisations and personalised suggestions.",
    tags: ["Python", "scikit-learn", "pandas", "Flask"],
    link: profile.github,
    demo: profile.github
  },
  {
    id: "blogging",
    title: "Blogging Platform",
    short: "BLOGGING",
    year: "2026",
    image: "/projects/project-11.svg",
    description:
      "A publishing platform with rich-text posts, tags, comments, search and secure accounts — built for writers and readers.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    link: profile.github,
    demo: profile.github
  },
  {
    id: "password-manager",
    title: "Password Manager",
    short: "PASSWORD VAULT",
    year: "2026",
    image: "/projects/project-12.svg",
    description:
      "A secure vault that encrypts and stores credentials behind a master password, with a generator, strength checks and clipboard copy.",
    tags: ["JavaScript", "Web Crypto API", "Node.js", "SQLite"],
    link: profile.github,
    demo: profile.github
  },
  {
    id: "voice-khata",
    title: "Voice-Khata",
    short: "VOICE-KHATA",
    year: "2026",
    image: "/projects/project-13.svg",
    description:
      "An AI-powered accounting system that records income and expenses by voice, transcribes and categorises entries, and shows clear reports.",
    tags: ["Python", "Speech Recognition", "NLP", "React"],
    link: profile.github,
    demo: profile.github
  },
  {
    id: "study-loop",
    title: "Study Loop — Landing System",
    short: "STUDY LOOP",
    year: "2026",
    image: "/projects/project-14.svg",
    description:
      "A conversion-focused landing page and reusable design system for a study-productivity app, with component, spacing and type scales.",
    tags: ["HTML", "CSS", "Design System", "Responsive"],
    link: profile.github,
    demo: profile.github
  },
  {
    id: "lumen",
    title: "Lumen Design System",
    short: "LUMEN DS",
    year: "2026",
    image: "/projects/project-15.svg",
    description:
      "An accessible component library with colour, spacing and typography tokens, reusable UI components, themes and documentation.",
    tags: ["React", "CSS", "Storybook", "Accessibility"],
    link: profile.github,
    demo: profile.github
  },
  {
    id: "usability-lumen",
    title: "Usability Testing — Lumen Web",
    short: "USABILITY LAB",
    year: "2026",
    image: "/projects/project-16.svg",
    description:
      "A usability study with test plans, moderated task sessions, severity-rated findings and prioritised design recommendations.",
    tags: ["UX Research", "Usability Testing", "Figma", "Documentation"],
    link: profile.github,
    demo: profile.github
  }
];

export const experience = [
  {
    role: "AIML Intern",
    org: "AITECHGEN TECHNOLOGIES",
    period: "2026",
    description:
      "Completed an internship as an AIML intern, working on machine learning concepts and practical model-building tasks. Received an internship completion certificate.",
    tags: ["Machine Learning", "Python", "Model Building"]
  },
  {
    role: "Virtual Internships & Online Hackathons",
    org: "Ongoing learning",
    period: "2026 — Present",
    description:
      "Currently completing virtual internships and joining online hackathons to build real-world projects, collaborate with teams and sharpen problem-solving.",
    tags: ["Remote", "Hackathons", "Teamwork"]
  },
  {
    role: "B.E. Artificial Intelligence & Machine Learning",
    org: "Aditya College of Engineering and Technology",
    period: "2023 — Present",
    description:
      "Pursuing a degree focused on machine learning, deep learning and data science while building projects and competing in hackathons.",
    tags: ["AIML", "Deep Learning", "Data Science"]
  },
  {
    role: "PUC — PCMB",
    org: "Reddy Jana Sangha PU College, Bengaluru",
    period: "2022 — 2024",
    description:
      "Completed pre-university studies in Physics, Chemistry, Mathematics and Biology, building a strong foundation in maths and science.",
    tags: ["Physics", "Maths", "Biology"]
  },
  {
    role: "SSLC — 94%",
    org: "Oxford Public School, Bengaluru",
    period: "2022",
    description:
      "Completed secondary education with an outstanding score of 94%.",
    tags: ["Academics", "Distinction"]
  }
];

export const achievements = [
  {
    title: "AIML Internship Certificate",
    meta: "AITECHGEN TECHNOLOGIES · 2026",
    description:
      "Completed an AIML internship with hands-on machine learning workflows and model building."
  },
  {
    title: "Smart India Hackathon",
    meta: "National Hackathon · 2025",
    description:
      "Built and presented a Disaster Management System for real-time reporting, rescue coordination and community alerts."
  },
  {
    title: "CMRIT — Nexgen Convergence",
    meta: "Inter-college Hackathon · 2025",
    description:
      "Presented Prompt-X, an AI prompt generator with a clean, friendly UI for students and creators."
  },
  {
    title: "SJCIT — AVINYA 2.0",
    meta: "College Tech Fest · 2025",
    description:
      "Built a Smart Traffic System using computer vision for congestion detection and smarter signal control."
  },
  {
    title: "Carnival 2025",
    meta: "Clinical Research Automation · 2025",
    description:
      "Delivered a presentation on the Sudden Medical Protocol at an academia-meets-industry event."
  },
  {
    title: "Diplomas in Computer Applications & Accounting",
    meta: "Certifications",
    description:
      "Completed foundational certifications covering computer fundamentals, office applications and accounting principles."
  }
];

const transitionCycle = [
  "glitch",
  "zoom",
  "wipe",
  "burn",
  "parallax",
  "clip",
  "dissolve"
];

const projectSlides = projects.map((project, i) => ({
  id: `project-${project.id}`,
  kind: "project",
  label: project.short,
  title: project.title,
  accent: ["#00f0ff", "#ff2e93", "#ffb800"][i % 3],
  duration: 6,
  track: `V${(i % 3) + 1}`,
  project
}));

const baseSlides = [
  {
    id: "intro",
    kind: "intro",
    label: "INTRO",
    title: "Intro Reel",
    accent: "#00f0ff",
    duration: 7,
    track: "V1"
  },
  {
    id: "about",
    kind: "about",
    label: "ABOUT",
    title: "About Vikitha",
    accent: "#ff2e93",
    duration: 6,
    track: "V1"
  },
  {
    id: "skills",
    kind: "skills",
    label: "SKILLS",
    title: "Skill Stack",
    accent: "#ffb800",
    duration: 7,
    track: "V2"
  },
  ...projectSlides,
  {
    id: "experience",
    kind: "experience",
    label: "EXPERIENCE",
    title: "Journey & Education",
    accent: "#00f0ff",
    duration: 7,
    track: "V3"
  },
  {
    id: "achievements",
    kind: "achievements",
    label: "AWARDS",
    title: "Achievements",
    accent: "#ff2e93",
    duration: 7,
    track: "V3"
  },
  {
    id: "contact",
    kind: "contact",
    label: "EXPORT",
    title: "Export Portfolio",
    accent: "#ffb800",
    duration: 8,
    track: "V3"
  }
];

export const slides = baseSlides.map((slide, i) => ({
  ...slide,
  transition: transitionCycle[i % transitionCycle.length]
}));
