import { db } from "@/lib/db";

export interface CompetitiveRadarValues {
  impact: number;
  consistency: number;
  adaptability: number;
  pressure: number;
  survival: number;
}

function clamp(v: number): number {
  return Math.min(100, Math.max(0, Math.round(v)));
}

export async function calcCompetitiveRadar(
  gameName: string,
  tagLine: string
): Promise<{
  radar: CompetitiveRadarValues;
  summary: {
    tournamentsPlayed: number;
    wins: number;
    losses: number;
    mvpCount: number;
    currentTeam: string | null;
    pastTeams: string[];
  };
}> {
  const member = await db.teamMember.findFirst({
    where: { gameName, tagLine },
    include: {
      team: {
        include: {
          tournaments: { include: { tournament: true } },
          matchesAsA: { where: { status: "FINISHED" } },
          matchesAsB: { where: { status: "FINISHED" } },
        },
      },
    },
  });

  if (!member) {
    return {
      radar: { impact: 0, consistency: 0, adaptability: 0, pressure: 0, survival: 0 },
      summary: { tournamentsPlayed: 0, wins: 0, losses: 0, mvpCount: 0, currentTeam: null, pastTeams: [] },
    };
  }

  const team = member.team;
  const pastTeamMembers = await db.teamMember.findMany({
    where: { gameName, tagLine, teamId: { not: team.id } },
    include: { team: true },
  });
  const pastTeams = pastTeamMembers.map((m) => m.team.name);

  const allMatches = [...team.matchesAsA, ...team.matchesAsB];
  const wins = allMatches.filter((m) => {
    if (m.teamAId === team.id) return m.scoreA! > m.scoreB!;
    return m.scoreB! > m.scoreA!;
  }).length;
  const losses = allMatches.length - wins;

  const tournamentIds = new Set(team.tournaments.map((tot) => tot.tournamentId));

  // — Valores del radar —
  // Impact: winrate * 80 + first-game-wins bonus
  const winrate = allMatches.length > 0 ? wins / allMatches.length : 0;
  const impact = clamp(winrate * 80 + (wins > losses ? 20 : 0));

  // Consistency: percentage of matches that ended 2-0 (not close)
  const blowouts = allMatches.filter((m) => {
    const diff = Math.abs((m.scoreA ?? 0) - (m.scoreB ?? 0));
    return diff >= 2;
  }).length;
  const consistency = clamp(allMatches.length > 0 ? (blowouts / allMatches.length) * 80 + 20 : 0);

  // Adaptability: per count of tournaments played + unique roles
  const uniqueTournaments = tournamentIds.size;
  const uniqueRoles = (
    await db.teamMember.findMany({
      where: { gameName, tagLine },
      distinct: ["role"],
    })
  ).length;
  const adaptability = clamp(uniqueTournaments * 15 + uniqueRoles * 15 + 20);

  // Pressure: winning first map in Bo3
  const firstMapWins = allMatches.filter((m) => {
    if (m.scoreA === null || m.scoreB === null) return false;
    return (m.teamAId === team.id && m.scoreA >= 1) || (m.teamBId === team.id && m.scoreB >= 1);
  }).length;
  const pressure = clamp(
    allMatches.length > 0 ? (firstMapWins / allMatches.length) * 80 + 20 : 0
  );

  // Survival: inverse of blowout losses (getting 0-2'd)
  const blowoutLosses = allMatches.filter((m) => {
    if (m.teamAId === team.id) return m.scoreA === 0;
    return m.scoreB === 0;
  }).length;
  const survival = clamp(100 - (blowoutLosses / Math.max(allMatches.length, 1)) * 100);

  return {
    radar: { impact, consistency, adaptability, pressure, survival },
    summary: {
      tournamentsPlayed: uniqueTournaments,
      wins,
      losses,
      mvpCount: 0,
      currentTeam: team.name,
      pastTeams,
    },
  };
}
