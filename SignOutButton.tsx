"use client";

import { signOut } from "next-auth/react";

export function SignOutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/login" })}
      className="border border-bronze/40 px-3 py-1.5 font-sans text-[0.6rem] uppercase tracking-[0.15em] text-bronze hover:bg-bronze hover:text-ivory"
    >
      Sign Out
    </button>
  );
}
