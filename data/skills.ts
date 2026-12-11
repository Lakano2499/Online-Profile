export interface FocusArea {
  id: string;
  title: string;
  icon: "code" | "brain" | "network";
  badge: "Core Skill" | "Interest / Learning";
  badgeType: "core" | "interest";
  description: string;
}

export const focusAreasData: FocusArea[] = [
  {
    id: "software-development",
    title: "Software Development",
    icon: "code",
    badge: "Core Skill",
    badgeType: "core",
    description:
      "Building web applications, cross-platform mobile apps, and interactive 2D games using Python, Dart, Flutter, JavaScript, Laravel, Godot, Firebase, and Supabase."
  },
  {
    id: "intelligent-systems",
    title: "Intelligent Systems",
    icon: "brain",
    badge: "Interest / Learning",
    badgeType: "interest",
    description:
      "Exploring applied machine learning and NLP workflows—including BERT, spaCy, NLTK, text classification, and AI-assisted systems—through coursework and hands-on projects."
  },
  {
    id: "basic-networking",
    title: "Basic Networking",
    icon: "network",
    badge: "Interest / Learning",
    badgeType: "interest",
    description:
      "Building foundational networking skills across Cisco IOS, routing protocols, Packet Tracer simulations, network topologies, and CLI configuration."
  }
];

export const softSkillsData: string[] = [
  "Problem Solving",
  "Team Collaboration",
  "Agile Workflows",
  "Attention to Detail",
  "Code Review",
  "Critical Thinking",
  "Communication",
  "Continuous Learning",
  "Time Management",
  "GitHub Collaboration"
];

export const technicalToolsData: string[] = [
  "Python",
  "Dart",
  "JavaScript",
  "HTML & CSS",
  "GDScript",
  "Flutter",
  "Godot",
  "Laravel",
  "Git & GitHub",
  "BERT / spaCy / NLTK",
  "Firebase & Supabase",
  "Cisco Packet Tracer"
];
