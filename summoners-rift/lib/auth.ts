import { NextAuthOptions } from "next-auth";
import DiscordProvider from "next-auth/providers/discord";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role: string;
    };
  }
  interface User {
    role?: string;
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    DiscordProvider({
      clientId: process.env.DISCORD_CLIENT_ID!,
      clientSecret: process.env.DISCORD_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      if (session.user) {
        session.user.id = (token.userId as string) ?? token.sub ?? "";
        session.user.role = (token.role as string) ?? "PLAYER";
      }
      return session;
    },
    async jwt({ token, user, account }) {
      const { db } = await import("@/lib/db");

      if (account && user) {
        let dbUser = await db.user.findUnique({
          where: { email: user.email! },
        });
        if (!dbUser) {
          dbUser = await db.user.create({
            data: {
              discordId: account.providerAccountId,
              name: user.name,
              email: user.email,
              image: user.image,
              role: "PLAYER",
            },
          });
        }
        token.role = dbUser.role;
        token.userId = dbUser.id;
      } else if (token.userId) {
        const dbUser = await db.user.findUnique({
          where: { id: token.userId as string },
          select: { role: true },
        });
        if (dbUser) {
          token.role = dbUser.role;
        }
      }
      return token;
    },
  },
  pages: {
    signIn: "/",
  },
};
