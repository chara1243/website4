import { prisma } from "@/lib/db";
import { ok } from "@/lib/crud";

// GET /api/admin/messages → all contact submissions, newest first
export async function GET() {
  const messages = await prisma.message.findMany({
    orderBy: { createdAt: "desc" },
  });
  return ok(messages);
}
