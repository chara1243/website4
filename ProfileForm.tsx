"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Social = { label: string; url: string };
type Profile = Record<string, unknown> & {
  socials?: unknown;
  competencies?: unknown;
};

function toArray(v: unknown): string[] {
  if (Array.isArray(v)) return v as string[];
  if (typeof v === "string") {
    try {
      const p = JSON.parse(v);
      return Array.isArray(p) ? p : [];
    } catch {
      return [];
    }
  }
  return [];
}
function toSocials(v: unknown): Social[] {
  const arr = Array.isArray(v) ? v : typeof v === "string" ? (() => { try { return JSON.parse(v); } catch { return []; } })() : [];
  return (arr as Social[]).filter((s) => s && typeof s.label === "string");
}

export function ProfileForm({ initial }: { initial: Profile | null }) {
  const router = useRouter();
  const [f, setF] = useState({
    name: String(initial?.name ?? ""),
    title: String(initial?.title ?? ""),
    tagline: String(initial?.tagline ?? ""),
    issueLabel: String(initial?.issueLabel ?? "Issue 01"),
    summary: String(initial?.summary ?? ""),
    pullQuote: String(initial?.pullQuote ?? ""),
    location: String(initial?.location ?? ""),
    email: String(initial?.email ?? ""),
    phone: String(initial?.phone ?? ""),
    website: String(initial?.website ?? ""),
  });
  const [competencies, setCompetencies] = useState<string[]>(toArray(initial?.competencies));
  const [socials, setSocials] = useState<Social[]>(toSocials(initial?.socials));
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [error, setError] = useState("");

  function set<K extends keyof typeof f>(k: K, v: string) {
    setF((prev) => ({ ...prev, [k]: v }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("saving");
    setError("");
    try {
      const res = await fetch("/api/admin/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, competencies, socials }),
      });
      if (!res.ok) {
        setStatus("error");
        setError("Save failed — check required fields.");
        return;
      }
      setStatus("saved");
      router.refresh();
      setTimeout(() => setStatus("idle"), 2000);
    } catch {
      setStatus("error");
      setError("Network error.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <L label="Name *"><input required value={f.name} onChange={(e) => set("name", e.target.value)} className={inp} /></L>
        <L label="Title *"><input required value={f.title} onChange={(e) => set("title", e.target.value)} className={inp} /></L>
        <L label="Tagline"><input value={f.tagline} onChange={(e) => set("tagline", e.target.value)} className={inp} /></L>
        <L label="Issue label"><input value={f.issueLabel} onChange={(e) => set("issueLabel", e.target.value)} className={inp} /></L>
        <L label="Email *"><input required type="email" value={f.email} onChange={(e) => set("email", e.target.value)} className={inp} /></L>
        <L label="Phone"><input value={f.phone} onChange={(e) => set("phone", e.target.value)} className={inp} /></L>
        <L label="Location"><input value={f.location} onChange={(e) => set("location", e.target.value)} className={inp} /></L>
        <L label="Website"><input value={f.website} onChange={(e) => set("website", e.target.value)} className={inp} /></L>
      </div>

      <L label="Summary *">
        <textarea required rows={4} value={f.summary} onChange={(e) => set("summary", e.target.value)} className={inp} />
      </L>
      <L label="Pull quote">
        <textarea rows={2} value={f.pullQuote} onChange={(e) => set("pullQuote", e.target.value)} className={inp} />
      </L>

      {/* Competencies — dynamic list */}
      <div>
        <div className="mb-1 font-sans text-[0.6rem] uppercase tracking-[0.15em] text-bronze">Core competencies</div>
        <div className="flex flex-col gap-2">
          {competencies.map((c, i) => (
            <div key={i} className="flex gap-2">
              <input
                value={c}
                onChange={(e) => setCompetencies(competencies.map((x, j) => (j === i ? e.target.value : x)))}
                className={inp}
              />
              <button type="button" onClick={() => setCompetencies(competencies.filter((_, j) => j !== i))} className={btnDel}>Remove</button>
            </div>
          ))}
          <button type="button" onClick={() => setCompetencies([...competencies, ""])} className={btnAdd}>+ Add competency</button>
        </div>
      </div>

      {/* Socials — dynamic list */}
      <div>
        <div className="mb-1 font-sans text-[0.6rem] uppercase tracking-[0.15em] text-bronze">Social links</div>
        <div className="flex flex-col gap-2">
          {socials.map((s, i) => (
            <div key={i} className="grid gap-2 sm:grid-cols-[1fr_2fr_auto]">
              <input placeholder="Label" value={s.label} onChange={(e) => setSocials(socials.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))} className={inp} />
              <input placeholder="https://…" value={s.url} onChange={(e) => setSocials(socials.map((x, j) => (j === i ? { ...x, url: e.target.value } : x)))} className={inp} />
              <button type="button" onClick={() => setSocials(socials.filter((_, j) => j !== i))} className={btnDel}>Remove</button>
            </div>
          ))}
          <button type="button" onClick={() => setSocials([...socials, { label: "", url: "" }])} className={btnAdd}>+ Add social link</button>
        </div>
      </div>

      {status === "error" && <p className="font-sans text-sm text-oxblood" role="alert">{error}</p>}

      <div className="flex items-center gap-3">
        <button type="submit" disabled={status === "saving"} className={btnPrimary}>
          {status === "saving" ? "Saving…" : "Save profile"}
        </button>
        {status === "saved" && <span className="font-sans text-sm text-bronze">Saved.</span>}
      </div>
    </form>
  );
}

const inp = "border border-bronze/40 bg-parchment px-2 py-1.5 font-serif text-sm focus:border-oxblood focus:outline-none";
const btnPrimary = "border-2 border-oxblood bg-oxblood/[0.04] px-5 py-2 font-display text-xs uppercase tracking-[0.15em] text-oxblood hover:bg-oxblood hover:text-ivory disabled:opacity-50";
const btnDel = "border border-oxblood px-2 py-1 font-sans text-[0.6rem] uppercase tracking-[0.1em] text-oxblood hover:bg-oxblood hover:text-ivory";
const btnAdd = "self-start border border-bronze px-3 py-1 font-sans text-[0.6rem] uppercase tracking-[0.1em] text-bronze hover:bg-bronze hover:text-ivory";

function L({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="font-sans text-[0.6rem] uppercase tracking-[0.15em] text-bronze">{label}</span>
      {children}
    </label>
  );
}
