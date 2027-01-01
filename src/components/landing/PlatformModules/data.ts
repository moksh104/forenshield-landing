export interface ModuleDetail {
  overview: string;
  features: string[];
  skills: string[];
}

export const MODULE_DETAILS: Record<string, ModuleDetail> = {
  "Cyber Academy": {
    overview: "Master the fundamentals of cyber defense through interactive, scenario-based learning modules. Build your foundational knowledge before facing live attacks.",
    features: [
      "Interactive learning modules",
      "Scenario-based knowledge checks",
      "Networking & Web Security basics",
      "Command-line fundamentals",
      "Progress tracking and certification",
    ],
    skills: ["Networking Basics", "Web Security", "Linux Essentials", "Cryptography"],
  },
  "Simulation Lab": {
    overview: "Face real-world attack scenarios in a gamified environment. Make critical decisions under pressure, execute commands in a live console, and earn XP based on your response effectiveness.",
    features: [
      "Live attack simulations",
      "Decision-based gameplay with consequences",
      "Real-time terminal console",
      "Objective tracking and scoring",
      "XP rewards and leaderboard",
    ],
    skills: ["Incident Response", "Decision Making", "Command Line", "Threat Containment"],
  },
  "Investigation Lab": {
    overview: "A professional-grade digital forensics workspace. Analyze disk images, memory dumps, network captures, and email artifacts with hex inspection, hash verification, and chain of custody tracking.",
    features: [
      "Hex editor with pattern highlighting",
      "SHA-256 hash verification",
      "Chain of custody tracking",
      "Artifact correlation engine",
      "Evidence board with drag-and-drop",
    ],
    skills: ["Digital Forensics", "Evidence Analysis", "Hash Verification", "Incident Response"],
  },
  "Activity & Alerts": {
    overview: "Stay on top of your learning and investigation activity with real-time updates on unlocked badges, weekly reports, assigned cases, and new courses.",
    features: [
      "Achievement unlocked notifications",
      "Weekly security posture report alerts",
      "New case assignment notifications",
      "Course unlock announcements",
      "Anomalous threat alert feed",
    ],
    skills: ["Alert Triage", "Activity Monitoring", "Progress Tracking", "Situational Awareness"],
  },
  "Mission Control": {
    overview: "Track your career progression as a cyber defender. View your rank, manage your current streak, and show off the badges you've earned across all academy lessons and investigations.",
    features: [
      "Global leaderboard rankings",
      "XP and level progression",
      "Daily activity streaks",
      "Achievement badge showcase",
      "Performance analytics",
    ],
    skills: ["Continuous Learning", "Threat Intelligence", "Leadership", "Team Defense"],
  },
};
