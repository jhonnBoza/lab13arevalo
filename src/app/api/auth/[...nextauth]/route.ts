import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";
import { findUserByEmail, verifyPassword } from "@/lib/users";
import { isLocked, recordFailure, resetAttempts } from "@/lib/loginAttempts";

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_ID as string,
      clientSecret: process.env.GITHUB_SECRET as string,
    }),
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = credentials?.email ?? "";
        const password = credentials?.password ?? "";

        if (isLocked(email)) {
          throw new Error("LOCKED");
        }

        const user = findUserByEmail(email);
        if (!user) {
          recordFailure(email);
          throw new Error("INVALID");
        }

        const valid = await verifyPassword(password, user.passwordHash);
        if (!valid) {
          const { locked, remaining } = recordFailure(email);
          if (locked) throw new Error("LOCKED");
          throw new Error(`INVALID:${remaining}`);
        }

        resetAttempts(email);
        return { id: user.id, name: user.name, email: user.email };
      },
    }),
  ],
  pages: {
    signIn: "/signIn",
  },
  session: { strategy: "jwt" as const },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
