import { prisma } from "@/lib/db";
import { publicationSchema } from "@/lib/validators";
import { listAll, createOne, ok, bad } from "@/lib/crud";

export async function GET() {
  const items = await listAll(prisma.publication);
  return ok(items);
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return bad("Invalid JSON");
  }
  try {
    const item = await createOne(prisma.publication, publicationSchema, body);
    return ok(item, 201);
  } catch {
    return bad("Validation failed", 400);
  }
}
