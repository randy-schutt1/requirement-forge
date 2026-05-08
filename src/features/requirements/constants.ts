import {
  BarChart3,
  Bot,
  FileDown,
  FolderKanban,
  Home,
  Mic,
  PlusCircle,
  Settings,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export const PROJECT_STATUSES = [
  "Idea",
  "Drafting",
  "Requirements Review",
  "Ready for Build",
  "In Development",
  "Completed",
] as const;

export const PROJECT_TYPES = [
  "Website",
  "Web app",
  "Mobile app",
  "Dashboard",
  "AI agent",
  "Automation workflow",
  "Internal tool",
  "Client project",
  "Learning platform",
] as const;

export const FORGE_CATEGORIES = [
  "Taqwa",
  "Amanah Capital",
  "Jasad Discipline",
  "Usrah Leadership",
  "Ilm & Mastery",
  "Wilayah Stewardship",
  "Business / Client",
  "Other",
] as const;

export const REQUIREMENT_TYPES = [
  "Functional",
  "Non-functional",
  "UI/UX",
  "Data",
  "Security",
  "Integration",
  "AI",
  "Voice",
  "Reporting",
  "Admin",
] as const;

export const REQUIREMENT_PRIORITIES = [
  "Must have",
  "Should have",
  "Could have",
  "Later",
] as const;

export const NAV_ITEMS: {
  href: string;
  label: string;
  icon: LucideIcon;
}[] = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/new-project", label: "New Project", icon: PlusCircle },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/requirements", label: "Requirement Builder", icon: Wrench },
  { href: "/ai-review", label: "AI Review", icon: Bot },
  { href: "/voice-notes", label: "Voice Notes", icon: Mic },
  { href: "/export", label: "Export Center", icon: FileDown },
  { href: "/settings", label: "Settings", icon: Settings },
];

export const DASHBOARD_QUICK_ACTIONS = [
  { href: "/new-project", label: "New Requirement", icon: PlusCircle },
  { href: "/voice-notes", label: "Voice Capture", icon: Mic },
  { href: "/export", label: "Generate Developer Prompt", icon: BarChart3 },
] as const;
