export interface ExperienceEntry {
  id: string;
  roleTitle: string;
  company: string;
  location: string;
  timeline: string;
  techStack: string[];
  problem: string;
  highlights: string[];
  impact: string;
}

export const EXPERIENCE_DATA: ExperienceEntry[] = [
  {
    id: "landlocked-labs",
    roleTitle: "Software Engineer",
    company: "LandLocked Labs",
    location: "Austin, TX",
    timeline: "Dec. 2023 – May 2024",
    techStack: ["Node.js", "WebSockets", "FastAPI", "PostgreSQL", "React"],
    problem:
      "Engineered high-concurrency backend services for multiplayer game state synchronization and a vector-similarity mentorship matching system.",
    highlights: [
      "Architected low-latency WebSocket state synchronization logic in Node.js for real-time multiplayer card gameplay across concurrent active clients.",
      "Designed FastAPI REST microservices for user profile management, automated matchmaking algorithms, and PostgreSQL game state persistence.",
      "Developed a custom mentorship matching engine utilizing vector similarity computations in PostgreSQL to pair mentors with mentees by technical skill profiles.",
      "Built an interactive React real-time activity feed and community discussion forum serving 500+ active users."
    ],
    impact: "Delivered sub-100ms real-time state synchronization and enabled dynamic mentorship discovery for 500+ active platform users."
  },
  {
    id: "iuser-solutions",
    roleTitle: "Co-founder & Systems Architect",
    company: "iuser solutions",
    location: "Lalitpur, Nepal",
    timeline: "Jan. 2022 – Apr. 2023",
    techStack: ["React", "Django", "PostgreSQL", "MongoDB", "Google Maps API"],
    problem:
      "Led end-to-end software architecture and development for commercial hospitality, pet e-commerce, and real-time veterinarian routing systems.",
    highlights: [
      "Architected full-stack React and Django hotel management web platforms featuring real-time room availability booking engines for 1,000+ active users.",
      "Engineered a 'Mobile Vet' booking service integrating Google Maps API for real-time veterinarian GPS tracking and automated scheduling dispatch.",
      "Designed an experimental pet marketplace featuring dynamic inventory management and secure multi-tier payment gateway integrations.",
      "Executed legacy database migration and schema refactoring to MongoDB to optimize high-volume document reads and write operations."
    ],
    impact: "Boosted database read/write throughput by 30% and powered booking operations for 1,000+ active monthly users across platforms."
  },
  {
    id: "aankhijhyal-tech",
    roleTitle: "Software Engineer",
    company: "AankhiJhyal Technologies",
    location: "Pokhara, Nepal",
    timeline: "Sept. 2020 – July 2021",
    techStack: ["Java", "Android SDK", "Firebase Realtime DB", "Room Database", "Bluetooth API", "MVVM"],
    problem:
      "Developed an offline-resilient Android language-learning ecosystem for elementary students operating in low-connectivity rural environments.",
    highlights: [
      "Built a native Android English-to-Nepali translation and vocabulary building application structured around clean MVVM architecture.",
      "Integrated Room Database local caching and Bluetooth P2P API for offline peer-to-peer data synchronization when internet access was unavailable.",
      "Created a real-time teacher progress dashboard with Firebase Realtime Database and LiveData to deliver actionable analytics on lesson mastery.",
      "Introduced automated unit testing and Scrum sprint workflows to streamline team velocity and code quality."
    ],
    impact: "Enabled uninterrupted peer-to-peer offline learning for rural schools and increased overall development workflow efficiency by 25%."
  }
];
