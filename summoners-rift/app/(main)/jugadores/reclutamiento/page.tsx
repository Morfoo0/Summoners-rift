import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { SearchBar } from "@/components/profile/SearchBar";
import { PlayerSummaryBar } from "@/components/profile/PlayerSummaryBar";

interface ReclutamientoPageProps {
  searchParams: Promise<{ name?: string; tag?: string; region?: string; debug?: string }>;
}

export default async function ReclutamientoPage({ searchParams }: ReclutamientoPageProps) {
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
  const session = await getServerSession(authOptions);

  let isAuthorized = false;
  if (session?.user?.id) {
    const { db } = await import("@/lib/db");
    const user = await db.user.findUnique({ where: { id: session.user.id } });
    if (user) {
      const { canViewRecruitment } = await import("@/lib/permissions");
      isAuthorized = await canViewRecruitment(user.id, undefined);
    }
  }

  if (!isAuthorized) {
    return (
      <div className="max-w-6xl space-y-6">
        <SearchBar variant="full" />
        <PlayerSummaryBar name={name} tag={tag} region={r} />
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <svg className="size-12 text-muted mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <p className="text-muted text-sm font-medium">Perfil de reclutamiento privado</p>
          <p className="text-muted text-xs mt-1 max-w-xs">
            Solo el dueño del perfil, los lideres de equipo y los administradores de Summoners Rift pueden ver esta seccion.
            {!session?.user && " Inicia sesion con Discord para continuar."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl space-y-6">
      <SearchBar variant="full" />
      <PlayerSummaryBar name={name} tag={tag} region={r} />
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-gold uppercase tracking-wider">Perfil de Reclutamiento</h3>
          <span className="text-[10px] font-semibold text-green bg-green/10 px-2 py-0.5 rounded-full">
            Disponible
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-xs text-muted mb-1">Rol principal</p>
            <p className="text-sm font-medium text-foreground">MID</p>
          </div>
          <div>
            <p className="text-xs text-muted mb-1">Rol secundario</p>
            <p className="text-sm font-medium text-foreground">TOP</p>
          </div>
          <div>
            <p className="text-xs text-muted mb-1">Rango preferido</p>
            <p className="text-sm font-medium text-foreground">Platino - Diamante</p>
          </div>
          <div>
            <p className="text-xs text-muted mb-1">Disponibilidad</p>
            <p className="text-sm font-medium text-foreground">Tardes y fines de semana</p>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-xs text-muted mb-1">Notas</p>
          <p className="text-sm text-foreground">
            Busco equipo competitivo para torneos LAN. Main Ahri y Akali. Prefiero composiciones de pick.
          </p>
        </div>
      </div>
    </div>
  );
}
