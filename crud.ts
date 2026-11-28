import { ZodTypeAny } from "zod";

// Minimal Prisma delegate interface — enough for the admin CRUD helpers
// without pulling in Prisma's deep generated types.
type Delegate = {
  findMany: (args?: Record<string, unknown>) => Promise<unknown[]>;
  create: (args: { data: Record<string, unknown> }) => Promise<unknown>;
  update: (args: { where: { id: string }; data: Record<string, unknown> }) => Promise<unknown>;
  delete: (args: { where: { id: string } }) => Promise<unknown>;
};

export async function listAll(model: Delegate) {
  return model.findMany({ orderBy: { sortOrder: "asc" } });
}

export async function createOne(model: Delegate, schema: ZodTypeAny, body: unknown) {
  const parsed = schema.parse(body);
  return model.create({ data: parsed as Record<string, unknown> });
}

export async function updateOne(model: Delegate, id: string, schema: ZodTypeAny, body: unknown) {
  const parsed = schema.parse(body);
  return model.update({ where: { id }, data: parsed as Record<string, unknown> });
}

export async function deleteOne(model: Delegate, id: string) {
  return model.delete({ where: { id } });
}

// Standard JSON responses for the route handlers.
export function ok(data: unknown, status = 200) {
  return Response.json(data, { status });
}
export function bad(message: string, status = 400) {
  return Response.json({ error: message }, { status });
}
