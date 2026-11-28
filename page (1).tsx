import { prisma } from "@/lib/db";
import { MessagesTable } from "@/components/admin/MessagesTable";

export const dynamic = "force-dynamic";

export default async function MessagesAdmin() {
  const messages = await prisma.message.findMany({ orderBy: { createdAt: "desc" } });
  const unread = messages.filter((m) => !m.read).length;
  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-ink">Messages</h1>
      <p className="mt-1 font-serif text-sm text-stone">
        Contact-form submissions. {unread} unread of {messages.length} total.
      </p>
      <div className="mt-6">
        <MessagesTable messages={messages as unknown as { id: string; name: string; email: string; subject: string; body: string; read: boolean; createdAt: string }[]} />
      </div>
    </div>
  );
}
