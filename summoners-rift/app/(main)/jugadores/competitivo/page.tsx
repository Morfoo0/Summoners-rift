import { SearchBar } from "@/components/profile/SearchBar";
import { PlayerSummaryBar } from "@/components/profile/PlayerSummaryBar";
import { CompetitiveSummary } from "@/components/profile/CompetitiveSummary";
import { CompetitivePlayerRadar } from "@/components/profile/CompetitivePlayerRadar";
import { calcCompetitiveRadar } from "@/lib/competitive-radar";
import { getCompArchetype } from "@/lib/competitive-archetypes";

interface CompetitivoPageProps {
  searchParams: Promise<{ name?: string; tag?: string; region?: string }>;
}

export default async function CompetitivoPage({ searchParams }: CompetitivoPageProps) {
  const { name, tag, region } = await searchParams;

  if (!name || !tag) {
    return (
      <div className="max-w-6xl">
        <SearchBar variant="full" />
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <h2 className="text-lg font-bold text-foreground mb-1">Buscar invocador</h2>
          <p className="text-sm text-muted">Ingresa el nombre y tag de un jugador.</p>
        </div>
      </div>
    );
  }

  const r = region ?? "la1";
  const { radar, summary } = await calcCompetitiveRadar(name, tag);
  const hasData = summary.tournamentsPlayed > 0;

  return (
    <div className="max-w-6xl space-y-6">
      <SearchBar variant="full" />
      <PlayerSummaryBar name={name} tag={tag} region={r} />

      {!hasData ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <svg className="size-12 text-muted mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5C6 4 6 9 6 9z" />
            <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5C18 4 18 9 18 9z" />
            <path d="M4 22h16" />
            <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
            <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
            <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
          </svg>
          <p className="text-muted text-sm font-medium">Sin historial competitivo</p>
          <p className="text-muted text-xs mt-1 max-w-xs">
            Este jugador aun no ha participado en torneos de Circus Rift.
          </p>
        </div>
      ) : (
        <>
          <CompetitiveSummary summary={summary} />
          <CompetitivePlayerRadar
            values={radar}
            archetype={getCompArchetype(radar)}
          />
        </>
      )}
    </div>
  );
}
