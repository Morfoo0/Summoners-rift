import { SearchBar } from "@/components/profile/SearchBar";
import { PlayerSummaryBar } from "@/components/profile/PlayerSummaryBar";
import Link from "next/link";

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
  const base = `/jugadores?name=${encodeURIComponent(name)}&tag=${encodeURIComponent(tag)}&region=${r}`;

  return (
    <div className="max-w-6xl space-y-6">
      <SearchBar variant="full" />
      <PlayerSummaryBar name={name} tag={tag} region={r} />

      <div className="flex flex-col items-center justify-center py-16 text-center">
        <svg className="size-12 text-muted mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5C6 4 6 9 6 9z" />
          <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5C18 4 18 9 18 9z" />
          <path d="M4 22h16" />
          <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
          <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
          <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
        </svg>
        <p className="text-muted text-sm font-medium">Estadisticas competitivas</p>
        <p className="text-muted text-xs mt-1 max-w-xs">
          El rendimiento en torneos de Summoners Rift estara disponible pronto.
        </p>
        <Link
          href={`${base}/soloq`}
          className="mt-4 text-xs text-gold hover:underline"
        >
          Ver estadisticas de SoloQ →
        </Link>
      </div>
    </div>
  );
}
