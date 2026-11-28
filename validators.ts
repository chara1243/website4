import { z } from "zod";

// Centralized Zod schemas for every input that crosses the API boundary.
// Each Route Handler parses its body against the matching schema before
// touching the database — this is the input-validation/sanitization layer.

const sortOrder = z.number().int().min(0).default(0);

export const profileSchema = z.object({
  name: z.string().min(1).max(120),
  title: z.string().min(1).max(160),
  tagline: z.string().max(240).default(""),
  issueLabel: z.string().max(60).default("Issue 01"),
  summary: z.string().min(1).max(2000),
  pullQuote: z.string().max(300).default(""),
  location: z.string().max(160).default(""),
  email: z.string().email(),
  phone: z.string().max(40).default(""),
  website: z.string().max(160).default(""),
  socials: z
    .array(z.object({ label: z.string().max(60), url: z.string().url().max(300) }))
    .default([]),
  competencies: z.array(z.string().max(80)).default([]),
});

export const educationSchema = z.object({
  institution: z.string().min(1).max(160),
  degree: z.string().min(1).max(60),
  field: z.string().min(1).max(120),
  startYear: z.number().int().min(1900).max(2100),
  endYear: z.number().int().min(1900).max(2100).nullable(),
  detail: z.string().max(800).default(""),
  sortOrder,
});

export const researchSchema = z.object({
  role: z.string().min(1).max(120),
  project: z.string().min(1).max(200),
  organization: z.string().min(1).max(200),
  period: z.string().max(60).default(""),
  location: z.string().max(160).default(""),
  description: z.string().min(1).max(1200),
  highlight: z.boolean().default(false),
  sortOrder,
});

export const publicationSchema = z.object({
  title: z.string().min(1).max(400),
  authors: z.string().min(1).max(300),
  journal: z.string().min(1).max(200),
  year: z.number().int().min(1900).max(2100),
  doi: z.string().max(200).default(""),
  url: z.string().max(400).default("").refine((v) => v === "" || /^https?:\/\//.test(v), {
    message: "URL must start with http:// or https://",
  }),
  sortOrder,
});

export const conferenceSchema = z.object({
  title: z.string().min(1).max(200),
  venue: z.string().min(1).max(200),
  year: z.number().int().min(1900).max(2100),
  detail: z.string().max(600).default(""),
  sortOrder,
});

export const certificationSchema = z.object({
  name: z.string().min(1).max(200),
  issuer: z.string().min(1).max(200),
  year: z.number().int().min(1900).max(2100),
  sortOrder,
});

export const skillSchema = z.object({
  category: z.string().min(1).max(60),
  name: z.string().min(1).max(120),
  sortOrder,
});

export const gallerySchema = z.object({
  caption: z.string().min(1).max(200),
  imageUrl: z.string().min(1).max(500).refine((v) => v.startsWith("/") || /^https?:\/\//.test(v), {
    message: "Image path must be site-relative (/images/...) or an absolute URL",
  }),
  sortOrder,
});

// Contact form — rate-limited server-side, never persisted as a User.
export const contactSchema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email(),
  subject: z.string().max(200).default(""),
  body: z.string().min(5).max(4000),
  // honeypot: bots fill this; humans never see it. Must be empty.
  company: z.string().max(0).default("").optional(),
});

// Helper: standard JSON error response.
export function fieldErrors(error: z.ZodError) {
  return { error: "Validation failed", fields: error.flatten().fieldErrors };
}
