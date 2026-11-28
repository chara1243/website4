import { prisma } from "@/lib/db";

// Typed shape of the full portfolio, shared by the public page and the admin.
export type PortfolioData = {
  profile: Awaited<ReturnType<typeof prisma.profile.findUnique>>;
  education: Awaited<ReturnType<typeof prisma.educationEntry.findMany>>;
  research: Awaited<ReturnType<typeof prisma.researchItem.findMany>>;
  publications: Awaited<ReturnType<typeof prisma.publication.findMany>>;
  conferences: Awaited<ReturnType<typeof prisma.conference.findMany>>;
  certifications: Awaited<ReturnType<typeof prisma.certification.findMany>>;
  skills: Awaited<ReturnType<typeof prisma.skill.findMany>>;
  gallery: Awaited<ReturnType<typeof prisma.galleryItem.findMany>>;
};

// One query batch for the whole public page. Sorted by sortOrder so the
// admin controls display order via the CMS without code changes.
export async function getPortfolioData(): Promise<PortfolioData> {
  const [profile, education, research, publications, conferences, certifications, skills, gallery] =
    await Promise.all([
      prisma.profile.findUnique({ where: { id: "profile-singleton" } }),
      prisma.educationEntry.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.researchItem.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.publication.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.conference.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.certification.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.skill.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.galleryItem.findMany({ orderBy: { sortOrder: "asc" } }),
    ]);
  return { profile, education, research, publications, conferences, certifications, skills, gallery };
}

// Parsed JSON helpers for the Profile's JSON fields.
export function parseSocials(profile: PortfolioData["profile"]): { label: string; url: string }[] {
  if (!profile?.socials) return [];
  try {
    const v = profile.socials;
    return Array.isArray(v) ? (v as { label: string; url: string }[]) : JSON.parse(v as string);
  } catch {
    return [];
  }
}

export function parseCompetencies(profile: PortfolioData["profile"]): string[] {
  if (!profile?.competencies) return [];
  try {
    const v = profile.competencies;
    return Array.isArray(v) ? (v as string[]) : JSON.parse(v as string);
  } catch {
    return [];
  }
}
