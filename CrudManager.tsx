"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type FieldType = "text" | "number" | "textarea" | "url" | "checkbox";
export type Field = {
  name: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  required?: boolean;
};

type Item = Record<string, unknown> & { id: string };

export function CrudManager({
  title,
  items,
  fields,
  apiBase,
  renderTitle,
  renderSubtitle,
}: {
  title: string;
  items: Item[];
  fields: Field[];
  apiBase: string;
  renderTitle: (item: Item) => string;
  renderSubtitle?: (item: Item) => string;
}) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function startEdit(item: Item) {
    setEditingId(item.id);
    const next: Record<string, string> = {};
    for (const f of fields) {
      const v = item[f.name];
      next[f.name] = f.type === "checkbox" ? "" : v == null ? "" : String(v);
    }
    setValues(next);
    setError("");
  }

  function startNew() {
    setEditingId(null);
    setValues({});
    setError("");
  }

  function buildPayload(): Record<string, unknown> {
    const payload: Record<string, unknown> = {};
    for (const f of fields) {
      const raw = values[f.name] ?? "";
      if (f.type === "number") {
        payload[f.name] = raw === "" ? null : Number(raw);
      } else if (f.type === "checkbox") {
        // presence of the checkbox name in `values`-set toggled state is handled in onChange
        payload[f.name] = raw === "true";
      } else {
        payload[f.name] = raw;
      }
    }
    return payload;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    const payload = buildPayload();
    const url = editingId ? `${apiBase}/${editingId}` : apiBase;
    const method = editingId ? "PUT" : "POST";
    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        setError(j.error || "Save failed.");
        return;
      }
      startNew();
      router.refresh();
    } catch {
      setError("Network error.");
    } finally {
      setSubmitting(false);
    }
  }

  async function onDelete(id: string) {
    if (!confirm("Delete this item? This cannot be undone.")) return;
    await fetch(`${apiBase}/${id}`, { method: "DELETE" });
    if (editingId === id) startNew();
    router.refresh();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* List */}
      <section>
        <h2 className="mb-3 font-display text-xl font-semibold text-ink">{title} ({items.length})</h2>
        <ul className="flex flex-col gap-2">
          {items.length === 0 && (
            <li className="font-serif text-sm italic text-stone">No entries yet.</li>
          )}
          {items.map((item) => (
            <li
              key={item.id}
              className={`flex items-center justify-between border px-3 py-2 ${
                editingId === item.id ? "border-oxblood bg-oxblood/[0.04]" : "border-bronze/30"
              }`}
            >
              <div className="min-w-0">
                <div className="truncate font-serif text-base text-ink">{renderTitle(item)}</div>
                {renderSubtitle && (
                  <div className="truncate font-sans text-[0.65rem] uppercase tracking-[0.1em] text-stone">
                    {renderSubtitle(item)}
                  </div>
                )}
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  onClick={() => startEdit(item)}
                  className="border border-bronze px-2 py-1 font-sans text-[0.6rem] uppercase tracking-[0.1em] text-bronze hover:bg-bronze hover:text-ivory"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(item.id)}
                  className="border border-oxblood px-2 py-1 font-sans text-[0.6rem] uppercase tracking-[0.1em] text-oxblood hover:bg-oxblood hover:text-ivory"
                >
                  Del
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Form */}
      <section>
        <h2 className="mb-3 font-display text-xl font-semibold text-ink">
          {editingId ? "Edit entry" : "Add new entry"}
        </h2>
        <form onSubmit={onSubmit} className="flex flex-col gap-3">
          {fields.map((f) => (
            <label key={f.name} className="flex flex-col gap-1">
              <span className="font-sans text-[0.6rem] uppercase tracking-[0.15em] text-bronze">
                {f.label}
                {f.required ? " *" : ""}
              </span>
              {f.type === "textarea" ? (
                <textarea
                  rows={3}
                  placeholder={f.placeholder}
                  required={f.required}
                  value={values[f.name] ?? ""}
                  onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
                  className="border border-bronze/40 bg-parchment px-2 py-1.5 font-serif text-sm focus:border-oxblood focus:outline-none"
                />
              ) : f.type === "checkbox" ? (
                <input
                  type="checkbox"
                  checked={values[f.name] === "true"}
                  onChange={(e) => setValues({ ...values, [f.name]: e.target.checked ? "true" : "" })}
                  className="h-4 w-4"
                />
              ) : (
                <input
                  type={f.type === "url" ? "url" : f.type === "number" ? "number" : "text"}
                  placeholder={f.placeholder}
                  required={f.required}
                  value={values[f.name] ?? ""}
                  onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
                  className="border border-bronze/40 bg-parchment px-2 py-1.5 font-serif text-sm focus:border-oxblood focus:outline-none"
                />
              )}
            </label>
          ))}
          {error && (
            <p className="font-sans text-sm text-oxblood" role="alert">
              {error}
            </p>
          )}
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={submitting}
              className="border-2 border-oxblood bg-oxblood/[0.04] px-4 py-2 font-display text-xs uppercase tracking-[0.15em] text-oxblood hover:bg-oxblood hover:text-ivory disabled:opacity-50"
            >
              {submitting ? "Saving…" : editingId ? "Update" : "Create"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={startNew}
                className="border border-bronze px-4 py-2 font-display text-xs uppercase tracking-[0.15em] text-bronze hover:bg-bronze hover:text-ivory"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}
