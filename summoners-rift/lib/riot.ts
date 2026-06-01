function getRiotKey() {
  const key = process.env.RIOT_API_KEY;
  if (!key) throw new Error("RIOT_API_KEY no configurada en .env.local");
  return key;
}

const AMERICAS = "https://americas.api.riotgames.com";

const regionalHosts: Record<string, string> = {
  la1: "https://la1.api.riotgames.com",
  la2: "https://la2.api.riotgames.com",
  na1: "https://na1.api.riotgames.com",
  euw1: "https://euw1.api.riotgames.com",
  eun1: "https://eun1.api.riotgames.com",
  br1: "https://br1.api.riotgames.com",
  oc1: "https://oc1.api.riotgames.com",
  tr1: "https://tr1.api.riotgames.com",
  jp1: "https://jp1.api.riotgames.com",
  kr: "https://kr.api.riotgames.com",
};

async function riotFetch(url: string): Promise<unknown> {
  const res = await fetch(url, {
    headers: { "X-Riot-Token": getRiotKey() },
    cache: "no-store",
  });
  if (res.status === 403 || res.status === 429) {
    throw new Error("Rate limit de Riot. Espera 2 minutos y vuelve a intentar.");
  }
  if (!res.ok) {
    if (res.status === 404) return null;
    throw new Error(`Riot API error: ${res.status}`);
  }
  return res.json();
}

export interface RiotAccount {
  puuid: string;
  gameName: string;
  tagLine: string;
}

export interface RiotSummoner {
  id: string;
  accountId: string;
  puuid: string;
  profileIconId: number;
  revisionDate: number;
  summonerLevel: number;
}

export interface RiotLeagueEntry {
  leagueId: string;
  queueType: string;
  tier: string;
  rank: string;
  summonerId: string;
  leaguePoints: number;
  wins: number;
  losses: number;
  veteran: boolean;
  inactive: boolean;
  freshBlood: boolean;
  hotStreak: boolean;
}

export interface RiotMastery {
  puuid: string;
  championId: number;
  championLevel: number;
  championPoints: number;
  lastPlayTime: number;
  championPointsSinceLastLevel: number;
  championPointsUntilNextLevel: number;
  tokensEarned: number;
}

export interface RiotMatch {
  metadata: { matchId: string; participants: string[] };
  info: {
    gameCreation: number;
    gameDuration: number;
    gameMode: string;
    gameType: string;
    participants: RiotMatchParticipant[];
  };
}

export interface RiotMatchParticipant {
  puuid: string;
  summonerName: string;
  championName: string;
  kills: number;
  deaths: number;
  assists: number;
  totalMinionsKilled: number;
  neutralMinionsKilled: number;
  totalDamageDealtToChampions: number;
  visionScore: number;
  win: boolean;
  item0: number;
  item1: number;
  item2: number;
  item3: number;
  item4: number;
  item5: number;
  item6: number;
  champLevel: number;
  summoner1Id: number;
  summoner2Id: number;
}

export async function getAccountByRiotId(gameName: string, tagLine: string) {
  return riotFetch(
    `${AMERICAS}/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine)}`
  ) as Promise<RiotAccount | null>;
}

export async function getSummonerByPuuid(region: string, puuid: string) {
  const host = regionalHosts[region];
  if (!host) throw new Error(`Region no soportada: ${region}`);
  return riotFetch(
    `${host}/lol/summoner/v4/summoners/by-puuid/${puuid}`
  ) as Promise<RiotSummoner | null>;
}

export async function getLeagueEntries(region: string, summonerId: string) {
  const host = regionalHosts[region];
  if (!host) throw new Error(`Region no soportada: ${region}`);
  return riotFetch(
    `${host}/lol/league/v4/entries/by-summoner/${summonerId}`
  ) as Promise<RiotLeagueEntry[] | null>;
}

export async function getTopMasteries(region: string, puuid: string, count = 5) {
  const host = regionalHosts[region];
  if (!host) throw new Error(`Region no soportada: ${region}`);
  return riotFetch(
    `${host}/lol/champion-mastery/v4/champion-masteries/by-puuid/${puuid}/top?count=${count}`
  ) as Promise<RiotMastery[] | null>;
}

export async function getMatchIds(puuid: string, count = 5) {
  return riotFetch(
    `${AMERICAS}/lol/match/v5/matches/by-puuid/${puuid}/ids?count=${count}`
  ) as Promise<string[] | null>;
}

export async function getMatch(matchId: string) {
  return riotFetch(
    `${AMERICAS}/lol/match/v5/matches/${matchId}`
  ) as Promise<RiotMatch | null>;
}

