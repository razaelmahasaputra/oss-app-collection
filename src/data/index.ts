import fs from "fs/promises";
import path from "path";
import { parse as parseYaml } from "yaml";

import { storagePublicUrl } from "@/lib/supabase";

const appsDir = path.join(process.cwd(), "src/data/apps");

export type AppStatus = "draft" | "under-review" | "published" | "archived";
export type AppPlatform = "web" | "desktop" | "mobile" | "cli";

export interface AppAssets {
  logo?: string;
  screenshots?: string[];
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

export interface AppVerification {
  virusTotal?: {
    scannedAt?: string;
    status?: string;
    scanId?: string;
  };
}

export interface AppFrontmatter {
  slug: string;
  status: AppStatus;
  name: string;
  shortDescription: string;
  category: string;
  tags: string[];
  platform: AppPlatform;
  license: string;
  repoUrl: string;
  homepageUrl?: string;
  featured?: boolean;
  createdAt?: string;
  updatedAt?: string;
  assets?: AppAssets;
  verification?: AppVerification;
}

export interface App extends AppFrontmatter {
  longDescription: string;
  logo?: string;
  screenshots: string[];
}

/**
 * Ekstrak frontmatter YAML di antara `---` di awal file Markdown.
 * Menggunakan YAML parser agar nested object (assets) dan array tersimpan benar.
 */
function parseFrontmatter(
  content: string
): { frontmatter: Partial<AppFrontmatter>; body: string } | null {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return null;

  try {
    const parsed = parseYaml(match[1]);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }
    return { frontmatter: parsed as Partial<AppFrontmatter>, body: match[2] };
  } catch {
    return null;
  }
}

/** Resolve nilai assets frontmatter menjadi URL publik Supabase. */
function resolveAsset(
  path: string | undefined,
  slug: string,
): string | undefined {
  if (!path) return undefined;
  if (/^https?:\/\//i.test(path)) return path;
  return storagePublicUrl(`${slug}/${path.replace(/^\/+/, "")}`);
}

/** Field wajib di frontmatter (kecuali yang opsional di AppFrontmatter). */
const REQUIRED_FIELDS: (keyof AppFrontmatter)[] = [
  "slug",
  "status",
  "name",
  "shortDescription",
  "category",
  "tags",
  "platform",
  "license",
  "repoUrl",
];

/** Validasi field wajib. Mengembalikan daftar field yang hilang atau kosong. */
function missingRequiredFields(
  frontmatter: Partial<AppFrontmatter>,
): string[] {
  const missing: string[] = [];

  for (const field of REQUIRED_FIELDS) {
    const value = frontmatter[field];

    if (value === undefined || value === null) {
      missing.push(field);
      continue;
    }

    // Array (tags) tidak boleh kosong
    if (Array.isArray(value) && value.length === 0) {
      missing.push(field);
      continue;
    }

    // String tidak boleh kosong setelah di-trim
    if (typeof value === "string" && value.trim() === "") {
      missing.push(field);
    }
  }

  // status harus salah satu dari enum yang diizinkan
  if (
    frontmatter.status &&
    !["draft", "under-review", "published", "archived"].includes(
      frontmatter.status,
    )
  ) {
    missing.push("status");
  }

  // platform harus salah satu dari enum yang diizinkan
  if (
    frontmatter.platform &&
    !["web", "desktop", "mobile", "cli"].includes(frontmatter.platform)
  ) {
    missing.push("platform");
  }

  return missing;
}

/** Ambil semua aplikasi dari file Markdown di src/data/apps/. */
export async function getApps(): Promise<App[]> {
  let files: string[];
  try {
    files = await fs.readdir(appsDir);
  } catch {
    return [];
  }

  const mdFiles = files.filter((f) => f.endsWith(".md"));

  const apps: App[] = [];
  for (const file of mdFiles) {
    const filePath = path.join(appsDir, file);
    const content = await fs.readFile(filePath, "utf-8");
    const parsed = parseFrontmatter(content);
    if (!parsed) {
      console.warn(`[apps] ${file}: tidak dapat mem-parse frontmatter, dilewati.`);
      continue;
    }

    const { frontmatter, body } = parsed;
    const missing = missingRequiredFields(frontmatter);
    if (missing.length > 0) {
      console.warn(
        `[apps] ${file}: field wajib hilang/kosong (${missing.join(
          ", ",
        )}), dilewati.`,
      );
      continue;
    }

    const slug = frontmatter.slug as string;

    const logo = frontmatter.assets?.logo;
    const screenshots = frontmatter.assets?.screenshots;

    apps.push({
      slug,
      status: frontmatter.status as AppStatus,
      name: frontmatter.name as string,
      shortDescription: frontmatter.shortDescription as string,
      category: frontmatter.category as string,
      tags: ((frontmatter.tags as string[]) || []) as string[],
      platform: (frontmatter.platform as AppPlatform) || "web",
      license: frontmatter.license as string,
      repoUrl: frontmatter.repoUrl as string,
      homepageUrl: frontmatter.homepageUrl,
      featured: frontmatter.featured,
      createdAt: frontmatter.createdAt,
      updatedAt: frontmatter.updatedAt,
      assets: frontmatter.assets,
      logo: typeof logo === "string" ? resolveAsset(logo, slug) : undefined,
      screenshots: (Array.isArray(screenshots) ? screenshots : [])
        .map((shot) => resolveAsset(shot, slug))
        .filter((shot): shot is string => Boolean(shot)),
      longDescription: body.trim(),
    });
  }

  return apps;
}

/** Ambil satu aplikasi berdasarkan slug. */
export async function getApp(slug: string): Promise<App | null> {
  const apps = await getApps();
  return apps.find((a) => a.slug === slug) || null;
}

/** Ambil hanya slug aplikasi yang statusnya published (untuk generateStaticParams). */
export async function getPublishedSlugs(): Promise<string[]> {
  const apps = await getApps();
  return apps
    .filter((a) => a.status === "published")
    .map((a) => a.slug);
}

/** Ambil semua aplikasi published (untuk halaman listing). */
export async function getPublishedApps(): Promise<App[]> {
  const apps = await getApps();
  return apps.filter((a) => a.status === "published");
}