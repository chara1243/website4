import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";

// Every /admin/* page is wrapped here. Middleware already blocks the
// unauthenticated; this redirect is a backstop for direct server rendering.
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/admin");
  return <AdminShell email={session.user.email ?? null}>{children}</AdminShell>;
}
