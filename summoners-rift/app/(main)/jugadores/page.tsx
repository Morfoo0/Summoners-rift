import { SearchBar } from "@/components/profile/SearchBar";

interface HubPageProps {
  searchParams: Promise<{ name?: string; tag?: string; region?: string }>;
}

export default async function JugadoresHubPage({ searchParams }: HubPageProps) {
  const { name, tag, region } = await searchParams;

  if (!name || !tag) {
    return (
      <div className="max-w-6xl">
        <SearchBar variant="full" />
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <svg className="size-16 text-muted mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <h2 className="text-lg font-bold text-foreground mb-1">Buscar invocador</h2>
          <p className="text-sm text-muted">Ingresa el nombre y tag de un jugador para ver su perfil.</p>
        </div>
      </div>
    );
  }

  const r = region ?? "la1";
  const { PlayerResultCards } = await import("@/components/profile/PlayerResultCards");

  return (
    <div className="max-w-6xl space-y-6">
      <SearchBar variant="full" />

      <div className="bg-card border border-border rounded-xl p-5">
        <h1 className="text-lg font-bold text-foreground mb-1">
          Resultados para {name}
          <span className="text-muted font-normal">#{tag}</span>
        </h1>
        <p className="text-xs text-muted">Selecciona una vista para ver las estadisticas del jugador.</p>
      </div>

      <PlayerResultCards name={name} tag={tag} region={r} />
    </div>
  );
}
