import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";

// Middleware runs on the Edge runtime, so it must NOT import the full
// lib/auth.ts (which pulls in Prisma + bcrypt). Instead it builds a
// lightweight NextAuth instance from the Edge-safe authConfig. The
// `authorized` callback in authConfig gates /admin and /api/admin; the JWT
// session cookie is read without any database call.
const { auth } = NextAuth(authConfig);

export default auth;

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
