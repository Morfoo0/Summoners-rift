import { getAccountByRiotId, getSummonerByPuuid, getLeagueEntries } from "@/lib/riot";
import { getMockProfile } from "@/lib/mock/profile-mock";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { RankCard } from "@/components/profile/RankCard";

const isProd = process.env.NODE_ENV === "production";

interface PlayerSummaryBarProps {
  name: string;
  tag: string;
  region: string;
}

export async function PlayerSummaryBar({ name, tag, region }: PlayerSummaryBarProps) {
  let data;
  if (isProd) {
    const account = await getAccountByRiotId(name, tag);
    if (!account) return <ErrorSummary message="Jugador no encontrado" />;
    const summoner = await getSummonerByPuuid(region, account.puuid);
    if (!summoner) return <ErrorSummary message="Error al obtener summoner" />;
    const leagueEntries = (await getLeagueEntries(region, summoner.id)) ?? [];
    data = { account, summoner, leagueEntries };
  } else {
    const mock = getMockProfile();
    data = { account: mock.account, summoner: mock.summoner, leagueEntries: mock.leagueEntries };
  }

  const soloQ = data.leagueEntries.find((e) => e.queueType === "RANKED_SOLO_5x5");
  const flex = data.leagueEntries.find((e) => e.queueType === "RANKED_FLEX_SR");

  return (
    <>
      <ProfileHeader
        summoner={data.summoner}
        gameName={data.account.gameName}
        tagLine={data.account.tagLine}
      />
      <div className="flex gap-4">
        {soloQ && <RankCard entry={soloQ} />}
        {flex && <RankCard entry={flex} />}
      </div>
    </>
  );
}

function ErrorSummary({ message }: { message: string }) {
  return (
    <div className="text-center py-8">
      <p className="text-red text-sm">{message}</p>
    </div>
  );
}
