import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import os from "os";
import path from "path";

export interface ConsultationPayload {
  name: string;
  email: string;
  phone: string;
  fitnessGoals: string;
  coachingType: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<ConsultationPayload>;

    const name = (body.name || "").trim();
    const email = (body.email || "").trim();
    const phone = (body.phone || "").trim();
    const fitnessGoals = (body.fitnessGoals || "").trim();
    const coachingType = (body.coachingType || "").trim();
    const message = (body.message || "").trim();

    const errors: Record<string, string> = {};

    if (name.length < 2) {
      errors.name = "Please enter your full name.";
    }
    if (!EMAIL_REGEX.test(email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (phone.length < 7) {
      errors.phone = "Please enter a valid phone number.";
    }
    if (!fitnessGoals) {
      errors.fitnessGoals = "Please specify your primary fitness goals.";
    }
    if (!coachingType) {
      errors.coachingType = "Please select a coaching program.";
    }
    if (message.length < 10) {
      errors.message =
        "Please share a few details about your current routine and goals (at least 10 characters).";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please check the highlighted fields and try again.",
          fieldErrors: errors,
        },
        { status: 400 }
      );
    }

    const inquiryId = `TWW-${Date.now().toString(36).toUpperCase()}`;
    const record = {
      id: inquiryId,
      submittedAt: new Date().toISOString(),
      name,
      email,
      phone,
      fitnessGoals,
      coachingType,
      message,
    };

    const dataDir = path.join(process.cwd(), "data");
    const tmpDir = path.join(os.tmpdir(), "train-with-walid-data");

    let existing: unknown[] = [];
    for (const dir of [tmpDir, dataDir]) {
      try {
        const content = await fs.readFile(
          path.join(dir, "consultations.json"),
          "utf-8"
        );
        const parsed = JSON.parse(content);
        if (Array.isArray(parsed)) {
          existing = parsed;
          break;
        }
      } catch {
        // Try next location
      }
    }

    existing.unshift(record);
    const serialized = JSON.stringify(existing, null, 2);
    try {
      await fs.mkdir(dataDir, { recursive: true });
      await fs.writeFile(
        path.join(dataDir, "consultations.json"),
        serialized,
        "utf-8"
      );
    } catch {
      await fs.mkdir(tmpDir, { recursive: true });
      await fs.writeFile(
        path.join(tmpDir, "consultations.json"),
        serialized,
        "utf-8"
      );
    }

    return NextResponse.json(
      {
        ok: true,
        inquiryId,
        submittedAt: record.submittedAt,
        summary: {
          name,
          email,
          coachingType,
          fitnessGoals,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Consultation API error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process your consultation request at this time.",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  const dirs = [
    path.join(os.tmpdir(), "train-with-walid-data"),
    path.join(process.cwd(), "data"),
  ];
  for (const dir of dirs) {
    try {
      const content = await fs.readFile(
        path.join(dir, "consultations.json"),
        "utf-8"
      );
      const records = JSON.parse(content);
      return NextResponse.json({
        ok: true,
        count: Array.isArray(records) ? records.length : 0,
      });
    } catch {
      // Try next location
    }
  }
  return NextResponse.json({ ok: true, count: 0 });
}

