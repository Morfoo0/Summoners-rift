import { Tournament } from "@/types";

export const mockTournaments: Tournament[] = [
  {
    id: "1",
    name: "Copa Invocador 2026",
    game: "LOL",
    status: "ONGOING",
    format: "DOUBLE_ELIMINATION",
    region: "LAN",
    maxTeams: 16,
    registeredTeams: 12,
    startDate: new Date(Date.now() - 7 * 86400000).toISOString(),
    description: "Torneo principal de League of Legends para la region LAN.",
    rules: "## Reglas Generales\n\n1. Todos los partidos se juegan en el servidor LAN.\n2. Los equipos deben estar presentes 10 minutos antes del inicio.\n3. Se permite pausa tecnica de maximo 5 minutos.\n\n## Formato\n\n- **Fase de Grupos**: 2 grupos de 6 equipos, formato round-robin.\n- **Eliminatoria**: Los 4 mejores de cada grupo avanzan a cuartos de final.\n- **Final**: Bo5 con bracket de doble eliminacion.\n\n## Restricciones\n\n- No se permite el uso de exploits conocidos.\n- Los campeones nuevos estan deshabilitados por 2 semanas.\n- El equipo local elige lado en partidas impares.",
  },
  {
    id: "2",
    name: "WildRift Clash",
    game: "WILDRIFT",
    status: "REGISTRATION",
    format: "SINGLE_ELIMINATION",
    region: "LAS",
    maxTeams: 8,
    registeredTeams: 5,
    startDate: new Date(Date.now() + 14 * 86400000).toISOString(),
    description: "Torneo de WildRift para equipos de LAS.",
    rules: "## Reglas Generales\n\n1. Todos los partidos se juegan en el servidor LAS.\n2. Los equipos deben tener minimo 5 jugadores titulares.\n3. Se permite un suplente por equipo.\n\n## Formato\n\n- **Eliminacion directa**: Single elimination bracket.\n- Cuartos de final: Bo1\n- Semifinal: Bo1\n- Final: Bo1\n\n## Restricciones\n\n- No se permite el uso de exploits conocidos.",
  },
  {
    id: "3",
    name: "TFT Masters",
    game: "TFT",
    status: "UPCOMING",
    format: "SWISS",
    region: "LAN",
    maxTeams: 32,
    registeredTeams: 20,
    startDate: new Date(Date.now() + 30 * 86400000).toISOString(),
    description: "Torneo de TFT formato suizo. 32 jugadores compiten por el titulo.",
    rules: "## Reglas Generales\n\n1. Torneo individual, no por equipos.\n2. Los jugadores deben estar en el lobby 5 minutos antes.\n\n## Formato\n\n- **Suizo**: 6 rondas, emparejamiento por puntuacion.\n- **Top 8**: Avanzan a la final con formato de lobby unico.\n\n## Puntuacion\n\n- 1er lugar: 8 pts\n- 2do lugar: 7 pts\n- 3er lugar: 6 pts\n- ...",
  },
  {
    id: "4",
    name: "Liga Nexo",
    game: "LOL",
    status: "FINISHED",
    format: "ROUND_ROBIN",
    region: "LAN",
    maxTeams: 10,
    registeredTeams: 10,
    startDate: new Date(Date.now() - 30 * 86400000).toISOString(),
    description: "Liga regular de League of Legends.",
    rules: "## Reglas Generales\n\n1. Liga todos contra todos, partidos Bo3.\n2. 10 equipos compiten durante 9 semanas.\n\n## Formato\n\n- **Round Robin**: Cada equipo juega contra todos los demas.\n- **Playoffs**: Los 6 mejores avanzan a playoffs.\n\n## Restricciones\n\n- No se permite el uso de exploits conocidos.",
  },
];

export function getTournament(id: string): Tournament | undefined {
  return mockTournaments.find((t) => t.id === id);
}
