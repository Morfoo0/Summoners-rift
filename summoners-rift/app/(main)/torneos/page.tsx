import { mockTournaments } from "@/lib/mock/tournaments";
import Link from "next/link";
import { cn } from "@/utils/cn";

const statusLabels: Record<string, string> = {
  UPCOMING: "Proximamente",
  REGISTRATION: "Inscripciones",
  ONGOING: "En curso",
  FINISHED: "Finalizado",
};

const statusStyles: Record<string, string> = {
  UPCOMING: "bg-blue/20 text-blue",
  REGISTRATION: "bg-green/20 text-green",
  ONGOING: "bg-red/20 text-red",
  FINISHED: "bg-muted/20 text-muted",
};

const gameLabels: Record<string, string> = {
  LOL: "League of Legends",
  WILDRIFT: "WildRift",
  TFT: "TFT",
};

export default function TorneosPage() {
  return (
    <div className="max-w-6xl">
      <h1 className="text-2xl font-bold text-foreground mb-6">Torneos</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockTournaments.map((t) => (
          <Link
            key={t.id}
            href={`/torneos/${t.id}/grupos`}
            className="bg-card border border-border rounded-lg p-5 hover:bg-card-hover hover:border-muted/30 transition-all group"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-base font-bold text-foreground group-hover:text-gold transition-colors">
                {t.name}
              </h3>
              <span className={cn(
                "text-[11px] font-semibold px-2 py-0.5 rounded-full shrink-0 ml-2",
                statusStyles[t.status]
              )}>
                {statusLabels[t.status]}
              </span>
            </div>

            <p className="text-xs text-muted mb-3 line-clamp-2">
              {t.description}
            </p>

            <div className="flex items-center justify-between text-xs text-muted pt-3 border-t border-border">
              <span>{gameLabels[t.game]}</span>
              <span>{t.registeredTeams}/{t.maxTeams} equipos</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
