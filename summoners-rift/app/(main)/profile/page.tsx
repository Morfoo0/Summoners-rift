import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { LoginButton } from "@/components/auth/LoginButton";
import { LinkRiotForm } from "@/components/profile/LinkRiotForm";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { RankCard } from "@/components/profile/RankCard";
import {
  RiotLeagueEntry, RiotMastery, RiotSummoner,
} from "@/lib/riot";

type ProfileData = {
  summoner: RiotSummoner | null;
  leagueEntries: RiotLeagueEntry[];
  masteries: RiotMastery[];
};
import { ChampionMasteries } from "@/components/profile/ChampionMasteries";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return (
      <div className="max-w-6xl">
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <svg className="size-16 text-muted mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          <h2 className="text-lg font-bold text-foreground mb-2">Tu perfil personal</h2>
          <p className="text-sm text-muted mb-4">Inicia sesion con Discord para ver tu perfil.</p>
          <div className="w-64">
            <LoginButton />
          </div>
        </div>
      </div>
    );
  }

  const user = await db.user.findUnique({ where: { id: session.user.id } });

  if (!user?.puuid) {
    return (
      <div className="max-w-6xl space-y-6">
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center gap-3 mb-1">
            <div className="size-10 rounded-full bg-border flex items-center justify-center text-base font-medium text-muted">
              {session.user.name?.[0] ?? "?"}
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{session.user.name}</p>
              <p className="text-xs text-muted">Cuenta de Discord vinculada</p>
            </div>
          </div>
        </div>
        <LinkRiotForm />
      </div>
    );
  }

  const { getAccountByRiotId, getSummonerByPuuid, getLeagueEntries, getTopMasteries } = await import("@/lib/riot");

  const profile: ProfileData = {
    summoner: null,
    leagueEntries: [],
    masteries: [],
  };

  if (process.env.NODE_ENV === "production") {
    if (user.gameName && user.tagLine) {
      const account = await getAccountByRiotId(user.gameName, user.tagLine).catch(() => null);
      if (account) {
        const region = "la1";
        profile.summoner = await getSummonerByPuuid(region, account.puuid).catch(() => null);
        if (profile.summoner) {
          profile.leagueEntries = (await getLeagueEntries(region, profile.summoner.id).catch(() => [])) ?? [];
          profile.masteries = (await getTopMasteries(region, account.puuid, 5).catch(() => [])) ?? [];
        }
      }
    }
  }

  const soloQ = profile.leagueEntries.find((e) => e.queueType === "RANKED_SOLO_5x5");
  const flex = profile.leagueEntries.find((e) => e.queueType === "RANKED_FLEX_SR");

  return (
    <div className="max-w-6xl space-y-6">
      {profile.summoner && (
        <ProfileHeader
          summoner={profile.summoner}
          gameName={user.gameName ?? "Invocador"}
          tagLine={user.tagLine ?? ""}
        />
      )}

      <div className="flex gap-4">
        {soloQ && <RankCard entry={soloQ} />}
        {flex && <RankCard entry={flex} />}
      </div>

      <ChampionMasteries masteries={profile.masteries} />
    </div>
  );
}
