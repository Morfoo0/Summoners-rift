import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function getSession() {
  return getServerSession(authOptions);
}

export async function currentUser() {
  const session = await getSession();
  if (!session?.user?.id) return null;
  return db.user.findUnique({ where: { id: session.user.id } });
}

export async function isAdmin(): Promise<boolean> {
  const user = await currentUser();
  return user?.role === "ADMIN";
}

export async function isCaptain(): Promise<boolean> {
  const user = await currentUser();
  if (!user) return false;
  const team = await db.teamMember.findFirst({
    where: { userId: user.id, isCaptain: true },
  });
  return !!team;
}

export async function canViewRecruitment(viewerId?: string, ownerUserId?: string): Promise<boolean> {
  if (!viewerId) return false;
  if (viewerId === ownerUserId) return true;

  const viewer = await db.user.findUnique({ where: { id: viewerId } });
  if (!viewer) return false;
  if (viewer.role === "ADMIN") return true;

  const isTeamCaptain = await db.teamMember.findFirst({
    where: { userId: viewer.id, isCaptain: true },
  });
  return !!isTeamCaptain;
}
