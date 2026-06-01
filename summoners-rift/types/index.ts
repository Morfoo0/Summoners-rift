export type Game = "LOL" | "WILDRIFT" | "TFT";
export type TournamentStatus = "UPCOMING" | "REGISTRATION" | "ONGOING" | "FINISHED";
export type TournamentFormat = "SINGLE_ELIMINATION" | "DOUBLE_ELIMINATION" | "ROUND_ROBIN" | "SWISS";
export type Tier = "IRON"|"BRONZE"|"SILVER"|"GOLD"|"PLATINUM"|"EMERALD"|"DIAMOND"|"MASTER"|"GRANDMASTER"|"CHALLENGER";
export type Division = "I"|"II"|"III"|"IV";

export interface RiotAccount {
  puuid: string;
  gameName: string;
  tagLine: string;
}

export interface Summoner {
  id: string;
  puuid: string;
  name: string;
  profileIconId: number;
  summonerLevel: number;
}

export interface LeagueEntry {
  queueType: "RANKED_SOLO_5x5" | "RANKED_FLEX_SR";
  tier: Tier;
  rank: Division;
  leaguePoints: number;
  wins: number;
  losses: number;
}

export interface ChampionMastery {
  championId: number;
  championName: string;
  championPoints: number;
}

export interface MatchParticipant {
  puuid: string;
  summonerName: string;
  championName: string;
  kills: number;
  deaths: number;
  assists: number;
  totalMinionsKilled: number;
  win: boolean;
}

export interface Match {
  metadata: { matchId: string };
  info: {
    gameDuration: number;
    gameMode: string;
    participants: MatchParticipant[];
  };
}

export interface TeamMember {
  id: string;
  userId: string;
  gameName: string;
  tagLine: string;
  role: "TOP"|"JUNGLE"|"MID"|"BOT"|"SUPPORT";
  isCaptain: boolean;
  leagueEntry?: LeagueEntry;
}

export interface Team {
  id: string;
  name: string;
  tag: string;
  captainId: string;
  members: TeamMember[];
  wins: number;
  losses: number;
}

export interface Tournament {
  id: string;
  name: string;
  game: Game;
  status: TournamentStatus;
  format: TournamentFormat;
  region: string;
  maxTeams: number;
  registeredTeams: number;
  startDate: string;
  description: string;
  rules: string;
}

export interface MatchSchedule {
  id: string;
  tournamentId: string;
  tournamentName: string;
  teamA: { id: string; name: string; tag: string };
  teamB: { id: string; name: string; tag: string };
  scheduledAt: string;
  status: "SCHEDULED"|"LIVE"|"FINISHED";
  game: Game;
  round: string;
}

export interface Vod {
  id: string;
  tournamentId: string;
  title: string;
  streamUrl: string;
  isLive: boolean;
  viewerCount?: number;
  duration?: number;
  game: Game;
  createdAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  type: "INFO"|"WARNING"|"MVP"|"RESULT";
  createdAt: string;
}

export interface DraftPick {
  matchId: string;
  phase: "BAN"|"PICK";
  teamId: string;
  championName: string;
  pickOrder: number;
}