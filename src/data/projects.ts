export interface ProjectEntry {
  id: string;
  title: string;
  subtitle: string;
  timeline: string;
  status: "active" | "coming-soon" | "completed";
  statusText: string;
  techStack: string[];
  description: string;
  keyFeatures: string[];
  engineeringHighlights: string[];
  demoUrl?: string;
  githubUrl?: string;
  hideLinks?: boolean;
}

export const PROJECTS_DATA: ProjectEntry[] = [
  {
    id: "flash-ai",
    title: "Flash-AI",
    subtitle: "Intelligent Study & Flashcard Generation Platform",
    timeline: "Jan. 2026 – Present",
    status: "active",
    statusText: "In Active Development",
    techStack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Gemini 2.0", "Redis"],
    description:
      "A full-stack intelligent learning platform leveraging generative AI to convert study materials into adaptive spaced-repetition flashcard decks and practice quizzes.",
    keyFeatures: [
      "Dynamic flashcard deck & quiz generation driven by Gemini 2.0 LLM prompts.",
      "Custom Spaced-Repetition Algorithm (SRS) computing optimal card review intervals based on user mastery scores.",
      "Asynchronous background queue architecture powered by Redis for seamless, non-blocking AI computation."
    ],
    engineeringHighlights: [
      "Implemented asynchronous task management with Redis queues to decouple heavy AI prompt processing from user-facing HTTP responses.",
      "Designed PostgreSQL database schemas with indexed foreign keys for high-performance retention tracking and session state.",
      "Engineered client-side optimistic UI updates and state management in React for sub-50ms visual feedback during reviews."
    ],
    githubUrl: "https://github.com/abhK0D3",
    demoUrl: undefined // Will update once deployed to production
  },
  {
    id: "game-server-engine",
    title: "Real-Time State Sync Engine",
    subtitle: "Low-Latency WebSocket Multiplayer Pipeline",
    timeline: "2024",
    status: "completed",
    statusText: "Architecture Showcase",
    techStack: ["Node.js", "WebSockets", "FastAPI", "PostgreSQL"],
    description:
      "A lightweight pub/sub WebSocket state synchronization engine designed for real-time multiplayer card games and collaborative canvas states.",
    keyFeatures: [
      "Sub-50ms client state broadcast pipeline.",
      "Conflict-free game state persistence with PostgreSQL snapshotting.",
      "Scalable event emitter architecture handling 500+ concurrent user sockets."
    ],
    engineeringHighlights: [
      "Utilized custom WebSocket payload serialization to minimize bandwidth usage per frame.",
      "Integrated FastAPI fallback REST API for reconnection state recovery and room matchmaking."
    ],
    hideLinks: true // Hide repository & demo links for closed architecture showcase
  }
];
