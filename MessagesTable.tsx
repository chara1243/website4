"use client";

import { useRouter } from "next/navigation";

type Message = {
  id: string;
  name: string;
  email: string;
  subject: string;
  body: string;
  read: boolean;
  createdAt: string;
};

export function MessagesTable({ messages }: { messages: Message[] }) {
  const router = useRouter();

  async function toggle(id: string, read: boolean) {
    await fetch(`/api/admin/messages/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ read: !read }),
    });
    router.refresh();
  }
  async function remove(id: string) {
    if (!confirm("Delete this message?")) return;
    await fetch(`/api/admin/messages/${id}`, { method: "DELETE" });
    router.refresh();
  }

  if (messages.length === 0) {
    return <p className="font-serif text-sm italic text-stone">No messages yet.</p>;
  }

  return (
    <ul className="flex flex-col gap-3">
      {messages.map((m) => (
        <li
          key={m.id}
          className={`border p-3 ${m.read ? "border-bronze/20 bg-parchment" : "border-oxblood bg-oxblood/[0.04]"}`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="font-display text-base font-semibold text-ink">
                {m.subject || "(no subject)"}
              </div>
              <div className="font-sans text-[0.65rem] uppercase tracking-[0.1em] text-stone">
                {m.name} · {m.email} · {new Date(m.createdAt).toLocaleString()}
              </div>
              <p className="mt-2 whitespace-pre-wrap font-serif text-sm text-ink-light">{m.body}</p>
            </div>
            <div className="flex shrink-0 flex-col gap-1">
              <button
                onClick={() => toggle(m.id, m.read)}
                className="border border-bronze px-2 py-1 font-sans text-[0.6rem] uppercase tracking-[0.1em] text-bronze hover:bg-bronze hover:text-ivory"
              >
                {m.read ? "Unread" : "Read"}
              </button>
              <button
                onClick={() => remove(m.id)}
                className="border border-oxblood px-2 py-1 font-sans text-[0.6rem] uppercase tracking-[0.1em] text-oxblood hover:bg-oxblood hover:text-ivory"
              >
                Del
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
