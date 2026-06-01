import { RiotAccount, RiotSummoner, RiotLeagueEntry, RiotMastery } from "@/lib/riot";

export function getMockProfile(): {
  account: RiotAccount;
  summoner: RiotSummoner;
  leagueEntries: RiotLeagueEntry[];
  masteries: RiotMastery[];
} {
  const account: RiotAccount = {
    puuid: "mock-puuid-0000-0000-0000-000000000000",
    gameName: "Invocador",
    tagLine: "LAN1",
  };

  const summoner: RiotSummoner = {
    id: "mock-summoner-id",
    accountId: "mock-account-id",
    puuid: account.puuid,
    profileIconId: 10,
    revisionDate: Date.now(),
    summonerLevel: 150,
  };

  const leagueEntries: RiotLeagueEntry[] = [
    {
      leagueId: "mock-league-1",
      queueType: "RANKED_SOLO_5x5",
      tier: "PLATINUM",
      rank: "II",
      summonerId: summoner.id,
      leaguePoints: 64,
      wins: 120,
      losses: 98,
      veteran: false,
      inactive: false,
      freshBlood: false,
      hotStreak: true,
    },
    {
      leagueId: "mock-league-2",
      queueType: "RANKED_FLEX_SR",
      tier: "GOLD",
      rank: "III",
      summonerId: summoner.id,
      leaguePoints: 32,
      wins: 45,
      losses: 40,
      veteran: false,
      inactive: false,
      freshBlood: true,
      hotStreak: false,
    },
  ];

  const masteries: RiotMastery[] = [
    { puuid: account.puuid, championId: 103, championLevel: 7, championPoints: 256000, lastPlayTime: Date.now() - 86400000, championPointsSinceLastLevel: 0, championPointsUntilNextLevel: 0, tokensEarned: 3 },
    { puuid: account.puuid, championId: 84, championLevel: 7, championPoints: 189000, lastPlayTime: Date.now() - 172800000, championPointsSinceLastLevel: 0, championPointsUntilNextLevel: 0, tokensEarned: 2 },
    { puuid: account.puuid, championId: 63, championLevel: 6, championPoints: 95000, lastPlayTime: Date.now() - 259200000, championPointsSinceLastLevel: 10000, championPointsUntilNextLevel: 15000, tokensEarned: 2 },
    { puuid: account.puuid, championId: 55, championLevel: 5, championPoints: 67000, lastPlayTime: Date.now() - 345600000, championPointsSinceLastLevel: 5000, championPointsUntilNextLevel: 20000, tokensEarned: 1 },
    { puuid: account.puuid, championId: 7, championLevel: 5, championPoints: 52000, lastPlayTime: Date.now() - 432000000, championPointsSinceLastLevel: 8000, championPointsUntilNextLevel: 15000, tokensEarned: 1 },
  ];

  return { account, summoner, leagueEntries, masteries };
}
