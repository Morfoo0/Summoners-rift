import { Vod } from "@/types";

export const mockStreams: Vod[] = [
  {
    id: "s1",
    tournamentId: "1",
    title: "Semifinal: Guerreros del Alba vs Eclipse",
    streamUrl: "https://player.twitch.tv/?channel=summonersrift_live&parent=localhost",
    isLive: true,
    viewerCount: 1243,
    game: "LOL",
    createdAt: new Date().toISOString(),
  },
  {
    id: "s2",
    tournamentId: "1",
    title: "Analisis post-partido: Cuartos de Final",
    streamUrl: "https://player.twitch.tv/?channel=summonersrift_analisis&parent=localhost",
    isLive: false,
    duration: 5400,
    game: "LOL",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: "s3",
    tournamentId: "2",
    title: "WildRift Clash - Jornada de practica",
    streamUrl: "https://player.twitch.tv/?channel=summonersrift_wr&parent=localhost",
    isLive: true,
    viewerCount: 567,
    game: "WILDRIFT",
    createdAt: new Date().toISOString(),
  },
];
