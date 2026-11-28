"use client";

import { useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatus("error");
        setError(
          typeof json.fields === "object"
            ? "Please check the form fields and try again."
            : json.error || "Something went wrong."
        );
        return;
      }
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setError("Network error. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="border-2 border-bronze bg-bronze/[0.04] p-6 text-center">
        <h3 className="font-display text-xl font-semibold text-oxblood">Message received</h3>
        <p className="mt-2 font-serif text-base text-ink-light">
          Thank you — your message has been recorded and you will hear back shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
      {/* Honeypot — visually hidden, humans never fill it. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" htmlFor="name">
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={120}
            className="w-full border border-bronze/40 bg-parchment px-3 py-2 font-serif text-base text-ink focus:border-oxblood focus:outline-none"
          />
        </Field>
        <Field label="Email" htmlFor="email">
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={120}
            className="w-full border border-bronze/40 bg-parchment px-3 py-2 font-serif text-base text-ink focus:border-oxblood focus:outline-none"
          />
        </Field>
      </div>
      <Field label="Subject" htmlFor="subject">
        <input
          id="subject"
          name="subject"
          type="text"
          maxLength={200}
          className="w-full border border-bronze/40 bg-parchment px-3 py-2 font-serif text-base text-ink focus:border-oxblood focus:outline-none"
        />
      </Field>
      <Field label="Message" htmlFor="body">
        <textarea
          id="body"
          name="body"
          required
          minLength={5}
          maxLength={4000}
          rows={6}
          className="w-full border border-bronze/40 bg-parchment px-3 py-2 font-serif text-base text-ink focus:border-oxblood focus:outline-none"
        />
      </Field>

      {status === "error" && (
        <p className="font-sans text-sm text-oxblood" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="self-start border-2 border-oxblood bg-oxblood/[0.04] px-6 py-3 font-display text-sm uppercase tracking-[0.2em] text-oxblood transition-colors hover:bg-oxblood hover:text-ivory disabled:opacity-50"
      >
        {status === "submitting" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="flex flex-col gap-1">
      <span className="font-sans text-[0.65rem] uppercase tracking-[0.15em] text-bronze">{label}</span>
      {children}
    </label>
  );
}
