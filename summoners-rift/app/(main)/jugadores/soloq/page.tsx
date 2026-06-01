import {
  getMatchIds,
  getMatch,
  RiotMatch,
} from "@/lib/riot";
import { calcRadar, RadarValues } from "@/lib/radar";
import { getArchetype, ArchetypeResult } from "@/lib/archetypes";
import { SearchBar } from "@/components/profile/SearchBar";
import { PlayerSummaryBar } from "@/components/profile/PlayerSummaryBar";
import { PlayerRadar } from "@/components/profile/PlayerRadar";
import { ChampionMasteries } from "@/components/profile/ChampionMasteries";
import { getMockMatches } from "@/lib/mock/matches-radar";
import { getMockProfile } from "@/lib/mock/profile-mock";
import { getTopMasteries } from "@/lib/riot";

interface SoloQPageProps {
  searchParams: Promise<{ name?: string; tag?: string; region?: string; analyze?: string }>;
}

const MATCH_COUNT = 3;
const MATCH_DELAY_MS = 800;
const isProd = process.env.NODE_ENV === "production";

async function fetchMatches(puuid: string) {
  const matchIds = await getMatchIds(puuid, MATCH_COUNT);
  const matches: RiotMatch[] = [];
  let matchError = false;

  if (matchIds && matchIds.length > 0) {
    for (const id of matchIds) {
      try {
        const m = await getMatch(id);
        if (m) matches.push(m);
      } catch {
        matchError = true;
        break;
      }
      if (matchIds.indexOf(id) < matchIds.length - 1) {
        await new Promise((r) => setTimeout(r, MATCH_DELAY_MS));
      }
    }
  }

  return { matches, matchError };
}

export default async function SoloQPage({ searchParams }: SoloQPageProps) {
  const { name, tag, region, analyze } = await searchParams;

  if (!name || !tag) {
    return (
      <div className="max-w-6xl">
        <SearchBar variant="full" />
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <h2 className="text-lg font-bold text-foreground mb-1">Buscar invocador</h2>
          <p className="text-sm text-muted">Ingresa el nombre y tag de un jugador para ver su perfil.</p>
        </div>
      </div>
    );
  }

  const r = region ?? "la1";

  let puuid: string;
  if (isProd) {
    const { getAccountByRiotId } = await import("@/lib/riot");
    const account = await getAccountByRiotId(name, tag);
    if (!account) {
      return (
        <div className="max-w-6xl"><SearchBar variant="full" />
          <p className="text-red text-sm text-center py-10">Jugador no encontrado</p>
        </div>
      );
    }
    puuid = account.puuid;
  } else {
    puuid = getMockProfile().account.puuid;
  }

  let radarValues: RadarValues = { kills: 0, damage: 0, kp: 0, survival: 0, vision: 0 };
  let archetype: ArchetypeResult | null = null;
  let matchError = false;
  let matchesCount = 0;

  if (analyze === "1") {
    if (isProd) {
      const matchData = await fetchMatches(puuid);
      matchError = matchData.matchError;
      matchesCount = matchData.matches.length;
      radarValues = calcRadar(matchData.matches, puuid);
    } else {
      const mockMatches = getMockMatches(puuid);
      matchesCount = mockMatches.length;
      radarValues = calcRadar(mockMatches, puuid);
    }
    archetype = getArchetype(radarValues);
  }

  let masteries;
  if (isProd) {
    masteries = (await getTopMasteries(r, puuid, 5)) ?? [];
  } else {
    masteries = getMockProfile().masteries;
  }

  return (
    <div className="max-w-6xl space-y-6">
      <SearchBar variant="full" />
      <PlayerSummaryBar name={name} tag={tag} region={r} />

      <PlayerRadar
        values={radarValues}
        archetype={archetype}
        name={name}
        tag={tag}
        region={r}
      />

      {matchError && (
        <p className="text-xs text-muted text-center">
          El analisis se basa en {matchesCount} de {MATCH_COUNT} partidas (rate limit alcanzado).
        </p>
      )}

      <ChampionMasteries masteries={masteries} />
    </div>
  );
}
