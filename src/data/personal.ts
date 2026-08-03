export interface PersonalInterest {
  title: string;
  category: string;
  description: string;
  iconName: string;
}

export const PERSONAL_INTERESTS: PersonalInterest[] = [
  {
    title: "System Performance & Tooling",
    category: "Technical Exploration",
    description: "Fascinated by high-throughput database query optimization, Redis caching patterns, and building developer micro-tools that strip away unnecessary friction.",
    iconName: "Cpu"
  },
  {
    title: "Open Source & Community",
    category: "Engagements",
    description: "Active advocate for accessible software. Former Howard West Scholar connected with developer communities in Austin, TX and Nepal.",
    iconName: "Globe"
  },
  {
    title: "Tech Reading & Algorithmic Design",
    category: "Continuous Learning",
    description: "Enjoy reading about distributed systems architecture, spaced repetition algorithms, and vector databases for modern LLM applications.",
    iconName: "BookOpen"
  },
  {
    title: "Hiking & Outdoors",
    category: "Personal Touch",
    description: "Unplugging in Texas State trail networks and outdoors, bringing a grounded, calm perspective back to software problem solving.",
    iconName: "Compass"
  }
];
