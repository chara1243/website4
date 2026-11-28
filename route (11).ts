import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { contactSchema } from "@/lib/validators";
import { sendContactNotification } from "@/lib/mail";

// Simple in-memory rate limiter (per IP, per 10 minutes).
// Adequate for a single portfolio; swap for Redis/Upstash if traffic grows.
const WINDOW_MS = 10 * 60 * 1000;
const MAX = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (arr.length >= MAX) {
    hits.set(ip, arr);
    return true;
  }
  arr.push(now);
  hits.set(ip, arr);
  return false;
}

function ipOf(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot: a hidden "company" field that humans leave blank.
  const raw = body as Record<string, unknown>;
  if (typeof raw.company === "string" && raw.company.trim() !== "") {
    // Pretend success so the bot moves on; do not store.
    return NextResponse.json({ ok: true });
  }

  if (rateLimited(ipOf(req))) {
    return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", fields: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }
  const { name, email, subject, body: text } = parsed.data;

  try {
    await prisma.message.create({
      data: { name, email, subject, body: text },
    });
    // Email is optional — failures here must not fail the request.
    const mail = await sendContactNotification({ name, email, subject, body: text });
    return NextResponse.json({ ok: true, emailed: mail.sent });
  } catch (err) {
    console.error("contact route error", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
