import { RiotMatch } from "@/lib/riot";

export interface RadarValues {
  kills: number;
  damage: number;
  kp: number;
  survival: number;
  vision: number;
}

function clamp(v: number): number {
  return Math.min(100, Math.max(0, Math.round(v)));
}

export function calcRadar(matches: RiotMatch[], puuid: string): RadarValues {
  const playerStats: {
    kills: number;
    deaths: number;
    assists: number;
    damage: number;
    vision: number;
    teamKills: number;
  }[] = [];

  for (const match of matches) {
    const participants = match.info.participants;
    const player = participants.find((p) => p.puuid === puuid);
    if (!player) continue;

    const playerIdx = participants.indexOf(player);
    const teamStart = playerIdx < 5 ? 0 : 5;
    const teamKills = participants
      .slice(teamStart, teamStart + 5)
      .reduce((sum, p) => sum + p.kills, 0);

    playerStats.push({
      kills: player.kills,
      deaths: player.deaths,
      assists: player.assists,
      damage: player.totalDamageDealtToChampions,
      vision: player.visionScore,
      teamKills,
    });
  }

  if (playerStats.length === 0) {
    return { kills: 0, damage: 0, kp: 0, survival: 0, vision: 0 };
  }

  const n = playerStats.length;
  const avg = (arr: number[]) => arr.reduce((a, b) => a + b, 0) / n;

  const avgKills = avg(playerStats.map((s) => s.kills));
  const avgDamage = avg(playerStats.map((s) => s.damage));
  const avgDeaths = avg(playerStats.map((s) => s.deaths));
  const avgVision = avg(playerStats.map((s) => s.vision));
  const totalKp = playerStats.reduce((sum, s) =>
    sum + (s.teamKills > 0 ? ((s.kills + s.assists) / s.teamKills) * 100 : 0),
  0) / n;

  return {
    kills: clamp((avgKills / 10) * 100),
    damage: clamp((avgDamage / 25000) * 100),
    kp: clamp(totalKp),
    survival: clamp(100 - avgDeaths * 10),
    vision: clamp((avgVision / 40) * 100),
  };
}
