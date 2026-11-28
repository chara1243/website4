import type { NextAuthConfig } from "next-auth";

// Edge-safe Auth.js config — used by middleware (Edge runtime).
// It contains NO Prisma or bcrypt imports: those live only in lib/auth.ts,
// which runs in the Node.js runtime via the route handler. This split is the
// official Auth.js v5 pattern for using a database in the Credentials
// authorize callback without breaking the Edge middleware bundle.
export const authConfig = {
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  providers: [], // providers with DB access are added in lib/auth.ts
  callbacks: {
    authorized: ({ auth, request }) => {
      const path = request.nextUrl.pathname;
      const isProtected = path.startsWith("/admin") || path.startsWith("/api/admin");
      if (isProtected) {
        return !!auth?.user;
      }
      return true;
    },
    jwt: ({ token, user }) => {
      if (user) token.id = user.id;
      return token;
    },
    session: ({ session, token }) => {
      if (token.id && session.user) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },
} satisfies NextAuthConfig;
