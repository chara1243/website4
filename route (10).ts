import { prisma } from "@/lib/db";
import { researchSchema } from "@/lib/validators";
import { listAll, createOne, ok, bad } from "@/lib/crud";

// GET /api/admin/research  → list all research items
export async function GET() {
  const items = await listAll(prisma.researchItem);
  return ok(items);
}

// POST /api/admin/research → create a research item
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return bad("Invalid JSON");
  }
  try {
    const item = await createOne(prisma.researchItem, researchSchema, body);
    return ok(item, 201);
  } catch {
    return bad("Validation failed", 400);
  }
}
