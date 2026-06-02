import { loadEnvConfig } from "@next/env";
loadEnvConfig(process.cwd());

import { PrismaClient } from "../lib/generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const db = new PrismaClient({ adapter });

const TEAMS = [
  { name: "Dragones del Nexo", tag: "DNX" },
  { name: "Fenix Esports", tag: "FNX" },
  { name: "Sombras del Vacio", tag: "SDV" },
  { name: "Tormenta Gris", tag: "TG" },
  { name: "Centinelas", tag: "CTN" },
  { name: "Legion Arcana", tag: "LGN" },
  { name: "Guerreros del Alba", tag: "GDA" },
  { name: "Eclipse", tag: "ECL" },
  { name: "Aurora Gaming", tag: "ARG" },
  { name: "Crimson Kings", tag: "CRK" },
  { name: "Nocturnos", tag: "NOC" },
  { name: "Vanguard", tag: "VNG" },
];

const ROLES = ["TOP", "JUNGLE", "MID", "BOT", "SUPPORT"] as const;

async function main() {
  console.log("🗑️  Limpiando datos existentes...");
  await db.match.deleteMany();
  await db.teamOnTournament.deleteMany();
  await db.teamMember.deleteMany();
  await db.team.deleteMany();
  await db.tournament.deleteMany();

  // ─── Torneos ─────────────────────────────────
  console.log("📅 Creando torneos...");
  const t1 = await db.tournament.create({
    data: {
      name: "Copa Invocador 2026",
      game: "LOL",
      status: "ONGOING",
      format: "DOUBLE_ELIMINATION",
      region: "LAN",
      maxTeams: 16,
      registeredTeams: 12,
      startDate: new Date("2026-05-01"),
      description: "El torneo principal de League of Legends para la region LAN.",
      rules: "Formato doble eliminacion. Partidas Bo3. Final Bo5.",
    },
  });

  const t2 = await db.tournament.create({
    data: {
      name: "Liga Nexo 2025",
      game: "LOL",
      status: "FINISHED",
      format: "ROUND_ROBIN",
      region: "LAN",
      maxTeams: 10,
      registeredTeams: 10,
      startDate: new Date("2025-09-01"),
      description: "Liga regular de League of Legends temporada 2025.",
      rules: "Formato round robin. Todos contra todos. Partidas Bo3.",
    },
  });

  // ─── Equipos ─────────────────────────────────
  console.log("🏋️  Creando equipos...");
  const createdTeams = await Promise.all(
    TEAMS.map((t) =>
      db.team.create({
        data: {
          name: t.name,
          tag: t.tag,
          captainId: "seed-captain",
          wins: 0,
          losses: 0,
        },
      })
    )
  );

  // ─── TeamMembers ────────────────────────────
  console.log("👥 Creando miembros de equipos...");
  const memberNames = [
    ["Luis", "Carla", "summer", "Ana", "Pedro"],
    ["Marco", "Lucia", "Jorge", "Sofia", "Ramon"],
    ["Diego", "Elena", "Ivan", "Nora", "Sergio"],
    ["Pablo", "Rosa", "Alex", "Mia", "Oscar"],
    ["Raul", "Luna", "Mario", "Eva", "Tomas"],
    ["Alan", "Iris", "Beto", "Lia", "Hugo"],
    ["Cesar", "Nina", "Erik", "Olga", "Memo"],
    ["Kike", "Tina", "Uriel", "Fany", "Gael"],
    ["Rene", "Paz", "Yair", "Liz", "Toni"],
    ["Sami", "Jade", "Vico", "Ruth", "Max"],
    ["Nico", "Dana", "Omar", "Pia", "Leo"],
    ["Bony", "Zara", "Ciro", "Amy", "Quin"],
  ];

  for (let ti = 0; ti < createdTeams.length; ti++) {
    const team = createdTeams[ti];
    const members = memberNames[ti];
    for (let mi = 0; mi < members.length; mi++) {
      const isCaptain = mi === 0;
      await db.teamMember.create({
        data: {
          teamId: team.id,
          gameName: members[mi],
          tagLine: ti === 0 && mi === 2 ? "LAN1" : "LAN",
          role: ROLES[mi],
          isCaptain,
        },
      });
    }
  }

  // ─── Vincular cuenta de summer ────────────
  const summerUser = await db.user.findFirst({
    where: { gameName: "summer", tagLine: "LAN1" },
  });

  if (summerUser) {
    console.log("🔗 Vinculando summer a Dragones del Nexo...");
    const summerMember = await db.teamMember.findFirst({
      where: { gameName: "summer", team: { tag: "DNX" } },
    });
    if (summerMember) {
      await db.teamMember.update({
        where: { id: summerMember.id },
        data: { userId: summerUser.id },
      });
    }
  }

  // ─── TeamOnTournament ─────────────────────
  console.log("🏆 Asignando equipos a torneos...");
  for (let ti = 0; ti < createdTeams.length; ti++) {
    await db.teamOnTournament.create({
      data: { teamId: createdTeams[ti].id, tournamentId: t1.id },
    });
  }
  for (let ti = 0; ti < 10; ti++) {
    await db.teamOnTournament.create({
      data: { teamId: createdTeams[ti].id, tournamentId: t2.id },
    });
  }

  // ─── Partidas ──────────────────────────────
  console.log("⚔️  Creando partidas...");

  const rounds = [
    { name: "Fase de Grupos A", matches: 6, offset: 0 },
    { name: "Fase de Grupos B", matches: 6, offset: 6 },
    { name: "Cuartos de Final", matches: 4, offset: 0 },
    { name: "Semifinal", matches: 2, offset: 0 },
    { name: "Final", matches: 1, offset: 0 },
    { name: "3er Puesto", matches: 1, offset: 0 },
  ];

  const results: [number, number][] = [
    [2, 0], [2, 1], [0, 2], [2, 0], [1, 2], [2, 1],
    [2, 0], [0, 2], [2, 1], [2, 0], [1, 2], [2, 1],
    [2, 0], [2, 1], [2, 0], [2, 1],
    [2, 0], [1, 2],
    [2, 0],
    [2, 1],
  ];

  const createMatches = async (
    tournamentId: string,
    teams: typeof createdTeams,
    startIdx: number
  ) => {
    let ri = 0;
    let teamIdx = startIdx;
    for (const round of rounds) {
      for (let i = 0; i < round.matches; i++) {
        const aIdx = teamIdx % teams.length;
        const bIdx = (aIdx + 1 + i) % teams.length;
        if (aIdx === bIdx) continue;
        const [scoreA, scoreB] = results[ri % results.length];
        await db.match.create({
          data: {
            tournamentId,
            teamAId: createdTeams[aIdx].id,
            teamBId: createdTeams[bIdx].id,
            scheduledAt: new Date(2026, 4, 1 + ri),
            status: "FINISHED",
            game: "LOL",
            round: round.name,
            scoreA,
            scoreB,
          },
        });
        ri++;
      }
      teamIdx = ri;
      if (tournamentId === t1.id && ri >= 20) break;
      if (tournamentId === t2.id && ri >= 10) break;
    }
  };

  await createMatches(t1.id, createdTeams, 0);
  await createMatches(t2.id, createdTeams.slice(0, 10), 3);

  const matchCount = await db.match.count();
  console.log(`✅ Seed completado. ${matchCount} partidas creadas.`);

  await db.$disconnect();
}

main().catch((e) => {
  console.error("❌ Error en seed:", e);
  process.exit(1);
});
