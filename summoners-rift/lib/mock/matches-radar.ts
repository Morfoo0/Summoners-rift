import { RiotMatch } from "@/lib/riot";

export function getMockMatches(puuid: string): RiotMatch[] {
  function makeMatch(config: {
    kills: number; deaths: number; assists: number;
    damage: number; vision: number;
    gameDuration: number; gameMode: string;
  }): RiotMatch {
    const playerTeam = Math.random() > 0.5 ? 0 : 5;
    const teamKills = config.kills * 4 + Math.floor(Math.random() * 6);
    const allyDefs = config.deaths > 0 ? config.deaths * 2 + 2 : 4;

    const participants: RiotMatch["info"]["participants"] = [];
    for (let i = 0; i < 10; i++) {
      const isTarget = i === playerTeam;
      const isAlly = i >= playerTeam && i < playerTeam + 5;
      participants.push({
        puuid: isTarget ? puuid : `mock-${i}`,
        summonerName: isTarget ? "Jugador" : `Jugador ${i}`,
        championName: ["Ahri", "Lee Sin", "Orianna", "Thresh", "Ezreal"][i % 5],
        kills: isTarget ? config.kills : isAlly ? Math.floor(teamKills / 4) : Math.floor(Math.random() * 6),
        deaths: isTarget ? config.deaths : isAlly ? allyDefs : Math.floor(Math.random() * 6),
        assists: isTarget ? config.assists : isAlly ? Math.floor(Math.random() * 8) : Math.floor(Math.random() * 8),
        totalMinionsKilled: 150 + Math.floor(Math.random() * 100),
        neutralMinionsKilled: Math.floor(Math.random() * 30),
        totalDamageDealtToChampions: isTarget ? config.damage : 8000 + Math.floor(Math.random() * 15000),
        visionScore: isTarget ? config.vision : 10 + Math.floor(Math.random() * 20),
        win: isTarget ? config.kills > config.deaths : Math.random() > 0.5,
        item0: 3157,
        item1: 3089,
        item2: 3135,
        item3: 3020,
        item4: 1056,
        item5: 1052,
        item6: 3340,
        champLevel: 14 + Math.floor(Math.random() * 4),
        summoner1Id: 4,
        summoner2Id: 14,
      });
    }

    return {
      metadata: {
        matchId: `mock-${Math.random().toString(36).slice(2)}`,
        participants: participants.map((p) => p.puuid),
      },
      info: {
        gameCreation: Date.now() - Math.floor(Math.random() * 86400000 * 7),
        gameDuration: config.gameDuration,
        gameMode: config.gameMode,
        gameType: "MATCHED_GAME",
        participants,
      },
    };
  }

  return [
    makeMatch({ kills: 8, deaths: 3, assists: 12, damage: 28000, vision: 45, gameDuration: 1800, gameMode: "CLASSIC" }),
    makeMatch({ kills: 5, deaths: 2, assists: 15, damage: 18000, vision: 52, gameDuration: 2100, gameMode: "CLASSIC" }),
    makeMatch({ kills: 4, deaths: 1, assists: 18, damage: 12000, vision: 58, gameDuration: 1600, gameMode: "CLASSIC" }),
  ];
}
