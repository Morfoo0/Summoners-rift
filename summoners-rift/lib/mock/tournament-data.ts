export interface TeamStanding {
  id: string;
  name: string;
  tag: string;
  wins: number;
  losses: number;
  points: number;
  streak: number;
}

export interface GroupData {
  name: string;
  teams: TeamStanding[];
}

export interface BracketMatch {
  id: string;
  teamA: { id: string; name: string; tag: string } | null;
  teamB: { id: string; name: string; tag: string } | null;
  scoreA: number | null;
  scoreB: number | null;
}

export interface BracketRound {
  name: string;
  matches: BracketMatch[];
}

const teams12: TeamStanding[] = [
  { id: "t1", name: "Dragones del Nexo", tag: "DNX", wins: 8, losses: 2, points: 24, streak: 4 },
  { id: "t2", name: "Fenix Esports", tag: "FNX", wins: 7, losses: 3, points: 21, streak: 2 },
  { id: "t3", name: "Sombras del Vacio", tag: "SDV", wins: 6, losses: 4, points: 18, streak: -1 },
  { id: "t4", name: "Tormenta Gris", tag: "TG", wins: 6, losses: 4, points: 18, streak: 1 },
  { id: "t5", name: "Centinelas", tag: "CTN", wins: 5, losses: 5, points: 15, streak: -2 },
  { id: "t6", name: "Legion Arcana", tag: "LGN", wins: 5, losses: 5, points: 15, streak: 1 },
  { id: "t7", name: "Guerreros del Alba", tag: "GDA", wins: 4, losses: 6, points: 12, streak: -1 },
  { id: "t8", name: "Eclipse", tag: "ECL", wins: 4, losses: 6, points: 12, streak: 2 },
  { id: "t9", name: "Aurora Gaming", tag: "ARG", wins: 3, losses: 7, points: 9, streak: -3 },
  { id: "t10", name: "Crimson Kings", tag: "CRK", wins: 3, losses: 7, points: 9, streak: 1 },
  { id: "t11", name: "Nocturnos", tag: "NOC", wins: 2, losses: 8, points: 6, streak: -4 },
  { id: "t12", name: "Vanguard", tag: "VNG", wins: 2, losses: 8, points: 6, streak: -2 },
];

const teamMap = new Map(teams12.map((t) => [t.id, t]));

export const tournamentGroups: Record<string, GroupData[]> = {
  "1": [
    {
      name: "Grupo Baron",
      teams: teams12.slice(0, 6),
    },
    {
      name: "Grupo Rise",
      teams: teams12.slice(6, 12),
    },
  ],
  "2": [],
  "3": [],
  "4": [],
};

export const tournamentStandings: Record<string, TeamStanding[]> = {
  "1": [...teams12].sort((a, b) => b.points - a.points || b.wins - a.wins),
  "2": teams12.slice(0, 5).map((t) => ({ ...t, wins: 0, losses: 0, points: 0, streak: 0 })),
  "3": teams12.slice(0, 8).map((t) => ({
    ...t, name: t.name, tag: t.tag, wins: 0, losses: 0, points: 0, streak: 0,
  })),
  "4": teams12.slice(0, 10).sort((a, b) => b.points - a.points || b.wins - a.wins),
};

function t(id: string) {
  const team = teamMap.get(id);
  return team ? { id: team.id, name: team.name, tag: team.tag } : null;
}

export const tournamentBrackets: Record<string, BracketRound[]> = {
  "1": [
    {
      name: "Cuartos de Final",
      matches: [
        { id: "b1", teamA: t("t1"), teamB: t("t8"), scoreA: 3, scoreB: 0 },
        { id: "b2", teamA: t("t4"), teamB: t("t5"), scoreA: 3, scoreB: 2 },
        { id: "b3", teamA: t("t2"), teamB: t("t7"), scoreA: 3, scoreB: 1 },
        { id: "b4", teamA: t("t3"), teamB: t("t6"), scoreA: 2, scoreB: 3 },
      ],
    },
    {
      name: "Semifinal",
      matches: [
        { id: "b5", teamA: t("t1"), teamB: t("t4"), scoreA: null, scoreB: null },
        { id: "b6", teamA: t("t2"), teamB: t("t6"), scoreA: null, scoreB: null },
      ],
    },
    {
      name: "Final",
      matches: [
        { id: "b7", teamA: null, teamB: null, scoreA: null, scoreB: null },
      ],
    },
    {
      name: "3er Puesto",
      matches: [
        { id: "b8", teamA: null, teamB: null, scoreA: null, scoreB: null },
      ],
    },
  ],
  "2": [],
  "3": [],
  "4": [],
};

export function getTournamentPhase(tournamentId: string): string {
  const phases: Record<string, string> = {
    "1": "Cuartos de Final",
    "2": "Inscripciones",
    "3": "Pre-torneo",
    "4": "Finalizado",
  };
  return phases[tournamentId] ?? "-";
}

export function getMatchesPlayed(tournamentId: string): number {
  const stats: Record<string, number> = {
    "1": 24,
    "2": 0,
    "3": 0,
    "4": 45,
  };
  return stats[tournamentId] ?? 0;
}

export function getTotalMatches(tournamentId: string): number {
  const stats: Record<string, number> = {
    "1": 32,
    "2": 7,
    "3": 48,
    "4": 45,
  };
  return stats[tournamentId] ?? 0;
}

export function getDaysRemaining(tournamentId: string): number {
  const endDates: Record<string, string> = {
    "1": new Date(Date.now() + 15 * 86400000).toISOString(),
    "2": new Date(Date.now() + 21 * 86400000).toISOString(),
    "3": new Date(Date.now() + 45 * 86400000).toISOString(),
    "4": new Date(Date.now() - 15 * 86400000).toISOString(),
  };
  const end = new Date(endDates[tournamentId] ?? Date.now());
  const diff = Math.ceil((end.getTime() - Date.now()) / 86400000);
  return Math.max(0, diff);
}

export const formatLabels: Record<string, string> = {
  SINGLE_ELIMINATION: "Eliminacion Simple",
  DOUBLE_ELIMINATION: "Doble Eliminacion",
  ROUND_ROBIN: "Round Robin",
  SWISS: "Formato Suizo",
};
