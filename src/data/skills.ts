export interface SkillGroup {
  category: string;
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["Python", "TypeScript", "Java", "C++", "SQL", "HTML/CSS"]
  },
  {
    category: "Frameworks & Libraries",
    skills: ["React", "FastAPI", "Django", "Node.js", "Express", "Android SDK"]
  },
  {
    category: "Databases & Storage",
    skills: ["PostgreSQL", "Redis", "MongoDB", "MySQL", "Room DB", "Firebase Realtime DB"]
  },
  {
    category: "Developer Tools & Infra",
    skills: ["Git", "Docker", "Linux / Bash", "WebSockets", "Firebase", "Android Studio"]
  }
];

export const TECHNICAL_PHILOSOPHY = {
  headline: "Pragmatic Engineering & Clean Architecture",
  sentences: [
    "I believe in building reliable software by prioritizing hands-on system architecture, readable code bases, and strictly typed APIs over superficial complexity.",
    "Engineered systems should fail gracefully, handle data persistence with intentional schema design, and perform efficiently under real-world constraints.",
    "Whether designing vector matching algorithms or low-latency WebSocket feeds, my focus is delivering clear business value with maintainable software."
  ]
};

export const EDUCATION = [
  {
    institution: "Texas State University",
    location: "San Marcos, TX",
    degree: "BS in Computer Science",
    timeline: "Aug. 2023 – July 2026",
    gpa: "3.18"
  },
  {
    institution: "Howard University",
    location: "Washington, D.C.",
    degree: "BS in Computer Science",
    timeline: "Aug. 2015 – Dec. 2018"
  }
];

export const HONORS = [
  {
    title: "Howard West Scholar",
    organization: "Co-organized by Google & Howard University",
    timeline: "May 2017 – Aug. 2017",
    description:
      "Selected as one of 26 scholars nationwide for an intensive, accelerated software engineering summer residency mentored directly by Google Engineers."
  }
];
