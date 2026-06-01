import { Tournament } from "@/types";
import { getTournamentPhase, getMatchesPlayed, getTotalMatches, getDaysRemaining, formatLabels } from "@/lib/mock/tournament-data";
import { cn } from "@/utils/cn";

const statusLabels: Record<string, string> = {
  UPCOMING: "Proximamente",
  REGISTRATION: "Inscripciones abiertas",
  ONGOING: "En curso",
  FINISHED: "Finalizado",
};

const statusStyles: Record<string, string> = {
  UPCOMING: "bg-blue/20 text-blue border-blue/30",
  REGISTRATION: "bg-green/20 text-green border-green/30",
  ONGOING: "bg-red/20 text-red border-red/30",
  FINISHED: "bg-muted/20 text-muted border-muted/30",
};

interface StatCardProps {
  label: string;
  value: string;
}

function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="bg-card-hover rounded-lg px-5 py-3 text-center border border-border">
      <p className="text-2xl font-bold text-foreground">{value}</p>
      <p className="text-xs text-muted mt-1">{label}</p>
    </div>
  );
}

interface TournamentBannerProps {
  tournament: Tournament;
}

export function TournamentBanner({ tournament }: TournamentBannerProps) {
  const phase = getTournamentPhase(tournament.id);
  const played = getMatchesPlayed(tournament.id);
  const total = getTotalMatches(tournament.id);
  const remaining = getDaysRemaining(tournament.id);

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <div className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
          <h1 className="text-2xl font-bold text-foreground">{tournament.name}</h1>
          <div className="flex items-center gap-2">
            <span className={cn(
              "text-xs font-semibold px-2.5 py-1 rounded-full border",
              statusStyles[tournament.status]
            )}>
              {statusLabels[tournament.status]}
            </span>
            <span className="text-xs text-muted">
              {tournament.game === "LOL" ? "League of Legends" : tournament.game === "WILDRIFT" ? "WildRift" : "TFT"}
            </span>
            <span className="text-xs text-muted uppercase">· {tournament.region}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          <StatCard
            label="Equipos"
            value={`${tournament.registeredTeams}/${tournament.maxTeams}`}
          />
          <StatCard label="Fase actual" value={phase} />
          <StatCard
            label="Partidas jugadas"
            value={`${played}/${total}`}
          />
          <StatCard
            label="Dias restantes"
            value={tournament.status === "FINISHED" ? "-" : String(remaining)}
          />
          <StatCard
            label="Formato"
            value={formatLabels[tournament.format] ?? tournament.format}
          />
        </div>
      </div>
    </div>
  );
}
