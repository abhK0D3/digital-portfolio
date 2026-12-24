// All the text on the page lives here. Dates follow the resume.

export interface Entry {
  title: string;
  dates: string;
  // Small grey line under the title, such as role and place.
  detail?: string;
  summary?: string;
  url?: string;
  linkLabel?: string;
  // In a two-column grid, take the full width.
  wide?: boolean;
}

export const email = ["abhiyan16", "gmail.com"].join("@");

export const links = [
  { label: "GitHub", href: "https://github.com/abhK0D3" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/abhiyan-sapkota-txst26",
  },
  { label: "Resume", href: "/resume.pdf" },
];

// Same four groups as the resume. This is the only place the stack is listed.
export const skills = [
  {
    title: "Languages",
    items: "Python, TypeScript, Go, Java, C++, SQL, HTML/CSS",
  },
  {
    title: "Frameworks",
    items: "React, Next.js, FastAPI, Django, Node.js, PyTorch, LangGraph",
  },
  {
    title: "Developer tools",
    items: "Git, GitHub Actions, Docker, Firebase, Android Studio, Linux",
  },
  {
    title: "Databases",
    items: "PostgreSQL, MongoDB, MySQL, Redis",
  },
];

export const experience: Entry[] = [
  {
    title: "Novus Group AI",
    dates: "Aug 2026 – Present",
    detail: "AI Engineer · Remote",
    summary:
      "Building a CRM-to-CAD platform for jewelers. An agent turns client notes into records, with a person approving each write. A design engine generates CAD candidates, checks them against manufacturing constraints and retries when a check fails, and a separate service converts 3D meshes into editable CAD parts.",
  },
  {
    title: "LandLocked Labs",
    dates: "Dec 2023 – Jan 2025",
    detail: "Software Engineer · Austin, TX",
    summary:
      "Built real-time multiplayer game logic with low-latency client sync, backend services for user accounts, matchmaking and game state, and a mentor-matching engine and community feed for 500+ users.",
  },
  {
    title: "iuser solutions",
    dates: "Jan 2022 – July 2023",
    detail: "Co-founder · Lalitpur, Nepal",
    summary:
      "Built two hotel management apps with real-time booking, used by 1,000+ people, along with a pet-products marketplace and a mobile vet booking service with live tracking.",
  },
  {
    title: "AankhiJhyal Technologies",
    dates: "Jan 2020 – Dec 2021",
    detail: "Software Engineer · Pokhara, Nepal",
    summary:
      "Built an Android app that teaches English and Nepali vocabulary to elementary students, with a dashboard for teachers and an offline mode that syncs over Bluetooth for schools with poor connectivity.",
  },
  {
    title: "Howard West",
    dates: "May 2017 – Aug 2017",
    detail: "Scholar · Mountain View, CA",
    summary:
      "One of 26 students selected for an accelerated summer program run by Google and Howard University. Took four courses taught by Google engineers and Howard professors, and built team software projects mentored by Google engineers.",
  },
  {
    title: "Wilson Consulting Group LLC",
    dates: "Dec 2015 – Aug 2016",
    detail: "Information Security Analyst Intern · Washington, D.C.–Baltimore area",
    summary:
      "Supported the firm and its clients on information security. Used the LogRhythm SIEM platform to monitor client systems and generate reports, and helped develop fixes for the vulnerabilities it exposed. Also assisted with evaluating and implementing security policies and processes.",
  },
];

export const projects: Entry[] = [
  {
    title: "Flash-AI",
    dates: "Jan 2026 – Present",
    url: "https://flashcards-theta-ebon.vercel.app/",
    linkLabel: "Open the app",
    summary:
      "A study app that generates flashcards and quizzes on request and uses spaced repetition to decide when each card comes back. Generation runs in the background so the app stays responsive.",
  },
  {
    title: "Network security lab",
    dates: "Feb 2026 – Apr 2026",
    summary:
      "Three projects in a sandbox of virtual machines behind a pfSense router. We wrote firewall rules from an access control matrix and verified them with Nmap scans and packet captures, then worked through attacks: SQL injection, stack overflow analysis in gdb, an SSH dictionary attack in C, and known-plaintext attacks on weak ciphers. We also researched known vulnerabilities in a legacy Windows 95 system and reproduced them in the sandbox.",
  },
];

export const education: Entry[] = [
  {
    title: "Texas State University",
    dates: "Aug 2023 – July 2026",
    detail: "BS in Computer Science · San Marcos, TX",
  },
  {
    title: "Howard University",
    dates: "Aug 2015 – Dec 2018",
    detail: "Studied Computer Science · Washington, D.C.",
  },
];
