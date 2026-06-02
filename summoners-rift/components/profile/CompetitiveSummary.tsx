interface CompetitiveSummaryProps {
  summary: {
    tournamentsPlayed: number;
    wins: number;
    losses: number;
    mvpCount: number;
    currentTeam: string | null;
    pastTeams: string[];
  };
}

export function CompetitiveSummary({ summary }: CompetitiveSummaryProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-5">
      <h3 className="text-sm font-bold text-muted uppercase tracking-wider mb-4">
        Resumen competitivo
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        <StatBox label="Torneos" value={summary.tournamentsPlayed} />
        <StatBox label="Victorias" value={summary.wins} color="text-green" />
        <StatBox label="Derrotas" value={summary.losses} color="text-red" />
        <StatBox label="MVP" value={summary.mvpCount} color="text-gold" />
      </div>

      <div className="pt-3 border-t border-border space-y-1">
        {summary.currentTeam && (
          <p className="text-xs text-muted">
            <span className="text-foreground font-medium">Equipo actual:</span>{" "}
            {summary.currentTeam}
          </p>
        )}
        {summary.pastTeams.length > 0 && (
          <p className="text-xs text-muted">
            <span className="text-foreground font-medium">Equipos anteriores:</span>{" "}
            {summary.pastTeams.join(", ")}
          </p>
        )}
      </div>
    </div>
  );
}

function StatBox({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color?: string;
}) {
  return (
    <div className="text-center">
      <p className={`text-2xl font-bold ${color ?? "text-foreground"}`}>
        {value}
      </p>
      <p className="text-xs text-muted">{label}</p>
    </div>
  );
}
