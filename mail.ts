import { Resend } from "resend";

// Transactional email — OPTIONAL.
// If RESEND_API_KEY is not set, the contact form still works: messages are
// persisted to the database and visible in /admin/messages. This module
// simply no-ops in that case instead of throwing.

let client: Resend | null = null;
function getClient(): Resend | null {
  if (client) return client;
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  client = new Resend(key);
  return client;
}

export async function sendContactNotification(input: {
  name: string;
  email: string;
  subject: string;
  body: string;
}): Promise<{ sent: boolean; error?: string }> {
  const resend = getClient();
  const to = process.env.CONTACT_NOTIFY_TO;
  if (!resend || !to) {
    return { sent: false, error: "Email not configured (RESEND_API_KEY / CONTACT_NOTIFY_TO missing)" };
  }
  const { error } = await resend.emails.send({
    from: "The Environmental Review <onboarding@resend.dev>",
    to,
    replyTo: input.email,
    subject: input.subject || `New contact message from ${input.name}`,
    text: [
      `Name: ${input.name}`,
      `Email: ${input.email}`,
      `Subject: ${input.subject}`,
      "",
      input.body,
    ].join("\n"),
  });
  if (error) return { sent: false, error: error.message };
  return { sent: true };
}
