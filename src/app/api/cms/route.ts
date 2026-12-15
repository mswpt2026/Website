import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import os from "os";
import path from "path";
import {
  TRAINING_PROGRAMS,
  TRANSFORMATION_CASES,
  TESTIMONIALS,
  INSTAGRAM_POSTS,
  COACHING_BENEFITS,
  HOW_IT_WORKS_STEPS,
  ProgramItem,
  TransformationCase,
  TestimonialItem,
  InstagramPost,
} from "@/data/brandData";

export interface SiteSettings {
  heroBadge: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroTitleLine3: string;
  heroSubtitle1: string;
  heroSubtitle2: string;
  heroImage: string;
  aboutLabel: string;
  aboutTitleLine1: string;
  aboutTitleLine2: string;
  aboutParagraph1: string;
  aboutParagraph2: string;
  aboutImage: string;
  instagramHandle: string;
  instagramUrl: string;
  contactEmail: string;
}

export interface CMSProgramItem extends ProgramItem {
  status?: "Active" | "Draft";
  featured?: boolean;
  updatedAt?: string;
}

export interface CMSTransformationCase extends TransformationCase {
  status?: "Published" | "Draft";
  featured?: boolean;
  updatedAt?: string;
}

export interface CMSTestimonialItem extends TestimonialItem {
  status?: "Published" | "Pending";
  featured?: boolean;
  updatedAt?: string;
}

export interface CMSInstagramPost extends InstagramPost {
  status?: "Published" | "Hidden";
  featured?: boolean;
  updatedAt?: string;
}

export interface CMSData {
  settings: SiteSettings;
  programs: CMSProgramItem[];
  transformations: CMSTransformationCase[];
  testimonials: CMSTestimonialItem[];
  instagramPosts: CMSInstagramPost[];
  benefits: typeof COACHING_BENEFITS;
  steps: typeof HOW_IT_WORKS_STEPS;
}

const DEFAULT_SETTINGS: SiteSettings = {
  heroBadge: "PERSONAL TRAINING / PERFORMANCE COACHING",
  heroTitleLine1: "BUILD YOUR",
  heroTitleLine2: "STRONGEST",
  heroTitleLine3: "SELF.",
  heroSubtitle1: "Personalized training. Proven strategies. Real results.",
  heroSubtitle2: "Take control of your fitness journey with Walid.",
  heroImage: "/images/hero-walid.jpg",
  aboutLabel: "ABOUT WALID",
  aboutTitleLine1: "MORE THAN",
  aboutTitleLine2: "JUST TRAINING.",
  aboutParagraph1:
    "I'm Walid — a personal trainer and fitness coach dedicated to helping you build a stronger, healthier, and more confident version of yourself.",
  aboutParagraph2:
    "My approach is simple: hard work, smart training, and consistency. No shortcuts. Just results.",
  aboutImage: "/images/about-walid.jpg",
  instagramHandle: "@trainwithwalid",
  instagramUrl: "https://www.instagram.com/trainwithwalid/",
  contactEmail: "coaching@trainwithwalid.com",
};

function getInitialCMSData(): CMSData {
  const today = "November 16, 2026";
  return {
    settings: DEFAULT_SETTINGS,
    programs: TRAINING_PROGRAMS.map((p) => ({
      ...p,
      status: "Active",
      featured: true,
      updatedAt: today,
    })),
    transformations: TRANSFORMATION_CASES.map((t) => ({
      ...t,
      status: "Published",
      featured: true,
      updatedAt: today,
    })),
    testimonials: TESTIMONIALS.map((t) => ({
      ...t,
      status: "Published",
      featured: true,
      updatedAt: today,
    })),
    instagramPosts: INSTAGRAM_POSTS.map((p) => ({
      ...p,
      status: "Published",
      featured: true,
      updatedAt: today,
    })),
    benefits: COACHING_BENEFITS,
    steps: HOW_IT_WORKS_STEPS,
  };
}

const DATA_DIR = path.join(process.cwd(), "data");
const TMP_DATA_DIR = path.join(os.tmpdir(), "train-with-walid-data");

async function readJsonWithFallback<T>(filename: string): Promise<T | null> {
  for (const dir of [TMP_DATA_DIR, DATA_DIR]) {
    try {
      const raw = await fs.readFile(path.join(dir, filename), "utf-8");
      return JSON.parse(raw) as T;
    } catch {
      // Try next location
    }
  }
  return null;
}

async function writeJsonWithFallback(
  filename: string,
  payload: unknown
): Promise<void> {
  const serialized = JSON.stringify(payload, null, 2);
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(path.join(DATA_DIR, filename), serialized, "utf-8");
  } catch {
    await fs.mkdir(TMP_DATA_DIR, { recursive: true });
    await fs.writeFile(path.join(TMP_DATA_DIR, filename), serialized, "utf-8");
  }
}

async function readCMSData(): Promise<CMSData> {
  const parsed = await readJsonWithFallback<Partial<CMSData>>("cms.json");
  if (parsed) {
    return {
      ...getInitialCMSData(),
      ...parsed,
      settings: {
        ...DEFAULT_SETTINGS,
        ...(parsed.settings || {}),
      },
    };
  }
  const initial = getInitialCMSData();
  try {
    await writeJsonWithFallback("cms.json", initial);
  } catch {
    // Ignore write failure on strictly read-only environments
  }
  return initial;
}

async function readConsultations() {
  const parsed = await readJsonWithFallback<unknown>("consultations.json");
  return Array.isArray(parsed) ? parsed : [];
}

export async function GET() {
  try {
    const cms = await readCMSData();
    const consultations = await readConsultations();
    return NextResponse.json({
      ok: true,
      cms,
      consultations,
    });
  } catch (err) {
    console.error("GET /api/cms error:", err);
    return NextResponse.json(
      { ok: false, error: "Failed to load CMS data" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const current = await readCMSData();

    if (body.cms) {
      const updated: CMSData = {
        ...current,
        ...body.cms,
        settings: {
          ...current.settings,
          ...(body.cms.settings || {}),
        },
      };
      await writeJsonWithFallback("cms.json", updated);
    }

    if (Array.isArray(body.consultations)) {
      await writeJsonWithFallback("consultations.json", body.consultations);
    }

    const latestCms = await readCMSData();
    const latestConsultations = await readConsultations();

    return NextResponse.json({
      ok: true,
      cms: latestCms,
      consultations: latestConsultations,
    });
  } catch (err) {
    console.error("PUT /api/cms error:", err);
    return NextResponse.json(
      { ok: false, error: "Failed to update CMS data" },
      { status: 500 }
    );
  }
}

