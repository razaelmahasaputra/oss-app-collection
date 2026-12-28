export type Platform = "web" | "desktop" | "mobile" | "cli";

export interface App {
  name: string;
  slug: string;
  shortDescription: string;
  longDescription: string;
  repoUrl: string;
  homepageUrl?: string;
  category: string;
  tags: string[];
  logo?: string;
  screenshots: string[];
  license: string;
  platform: Platform;
  featured?: boolean;
}

export const categories = [
  "Developer Tools",
  "Productivity",
  "Design",
  "Communication",
  "Media",
  "Utilities",
  "Education",
  "Finance",
  "Other",
] as const;