import { MatchSchedule } from "@/types";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { cn } from "@/utils/cn";

function formatMatchDate(iso: string) {
  const d = new Date(iso);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const time = d.toLocaleTimeString("es", { hour: "2-digit", minute: "2-digit" });

  if (d.toDateString() === today.toDateString()) return `Hoy · ${time}`;
  if (d.toDateString() === tomorrow.toDateString()) return `Manana · ${time}`;

  return `${d.toLocaleDateString("es", { day: "numeric", month: "short" })} · ${time}`;
}

interface UpcomingMatchesProps {
  matches: MatchSchedule[];
}

export function UpcomingMatches({ matches }: UpcomingMatchesProps) {
  if (matches.length === 0) {
    return (
      <section>
        <SectionHeader title="Proximos enfrentamientos" />
        <p className="text-muted text-sm">No hay enfrentamientos programados.</p>
      </section>
    );
  }

  return (
    <section>
      <SectionHeader
        title="Proximos enfrentamientos"
        description="Partidos programados de los torneos activos"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {matches.slice(0, 6).map((m) => (
          <div
            key={m.id}
            className={cn(
              "bg-card border rounded-lg p-4 hover:bg-card-hover transition-colors",
              m.status === "LIVE" ? "border-red/50" : "border-border"
            )}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-muted">{m.tournamentName}</span>
              {m.status === "LIVE" && (
                <span className="flex items-center gap-1.5 text-xs font-semibold text-red">
                  <span className="size-1.5 rounded-full bg-red animate-pulse" />
                  EN VIVO
                </span>
              )}
            </div>

            <div className="flex items-center justify-between mb-3">
              <div className="flex-1 text-right">
                <p className="text-sm font-semibold text-foreground">{m.teamA.name}</p>
                <p className="text-xs text-muted">{m.teamA.tag}</p>
              </div>

              <div className="px-4 text-center">
                <span className="text-xs font-bold text-gold uppercase">VS</span>
              </div>

              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">{m.teamB.name}</p>
                <p className="text-xs text-muted">{m.teamB.tag}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-border">
              <span className="text-xs text-muted">{m.round}</span>
              <span className="text-xs text-muted">{formatMatchDate(m.scheduledAt)}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
