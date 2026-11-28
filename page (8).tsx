"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const params = useSearchParams();
  const callbackUrl = params.get("callbackUrl") || "/admin";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl,
    });
    setLoading(false);
    if (res?.error) {
      setError("Invalid email or password.");
      return;
    }
    router.push(callbackUrl);
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-parchment px-4">
      <div className="paper-texture" aria-hidden />
      <div className="w-full max-w-md border border-bronze/40 bg-ivory/60 p-8 shadow-md">
        <div className="text-center">
          <div className="font-display text-2xl font-semibold text-ink">The Environmental Review</div>
          <div className="mt-1 font-sans text-[0.65rem] uppercase tracking-[0.2em] text-bronze">
            Admin Sign In
          </div>
        </div>
        <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-4">
          <label className="flex flex-col gap-1">
            <span className="font-sans text-[0.65rem] uppercase tracking-[0.15em] text-bronze">Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-bronze/40 bg-parchment px-3 py-2 font-serif text-base focus:border-oxblood focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-sans text-[0.65rem] uppercase tracking-[0.15em] text-bronze">Password</span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-bronze/40 bg-parchment px-3 py-2 font-serif text-base focus:border-oxblood focus:outline-none"
            />
          </label>
          {error && (
            <p className="font-sans text-sm text-oxblood" role="alert">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="mt-2 border-2 border-oxblood bg-oxblood/[0.04] px-6 py-3 font-display text-sm uppercase tracking-[0.2em] text-oxblood transition-colors hover:bg-oxblood hover:text-ivory disabled:opacity-50"
          >
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>
      </div>
    </main>
  );
}
