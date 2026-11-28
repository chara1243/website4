import { prisma } from "@/lib/db";
import { profileSchema } from "@/lib/validators";
import { ok, bad } from "@/lib/crud";

// GET /api/admin/profile → the singleton profile
export async function GET() {
  const profile = await prisma.profile.findUnique({ where: { id: "profile-singleton" } });
  return ok(profile);
}

// PUT /api/admin/profile → upsert the singleton profile
export async function PUT(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return bad("Invalid JSON");
  }
  const parsed = profileSchema.safeParse(body);
  if (!parsed.success) {
    return bad("Validation failed");
  }
  const data = {
    ...parsed.data,
    socials: parsed.data.socials as unknown as object,
    competencies: parsed.data.competencies as unknown as object,
  };
  const profile = await prisma.profile.upsert({
    where: { id: "profile-singleton" },
    update: data,
    create: { id: "profile-singleton", ...data },
  });
  return ok(profile);
}
