import { Tournament } from "@/types";
import { tournamentStandings } from "@/lib/mock/tournament-data";
import { calcWinrate } from "@/utils/format";
import { cn } from "@/utils/cn";

interface TournamentRankingProps {
  tournament: Tournament;
}

export function TournamentRanking({ tournament }: TournamentRankingProps) {
  const standings = tournamentStandings[tournament.id];

  if (!standings || standings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <svg className="size-12 text-muted mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" x2="18" y1="20" y2="10" />
          <line x1="12" x2="12" y1="20" y2="4" />
          <line x1="6" x2="6" y1="20" y2="14" />
        </svg>
        <p className="text-muted text-sm font-medium">Ranking no disponible</p>
        <p className="text-muted text-xs mt-1">Aun no hay datos de clasificacion para este torneo.</p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-muted text-xs uppercase tracking-wider bg-card-hover">
              <th className="text-left py-3 px-4 font-medium">#</th>
              <th className="text-left py-3 px-4 font-medium">Equipo</th>
              <th className="text-center py-3 px-3 font-medium">Pts</th>
              <th className="text-center py-3 px-3 font-medium">PJ</th>
              <th className="text-center py-3 px-3 font-medium">W</th>
              <th className="text-center py-3 px-3 font-medium">L</th>
              <th className="text-center py-3 px-3 font-medium">WR</th>
              <th className="text-center py-3 px-3 font-medium">Racha</th>
            </tr>
          </thead>
          <tbody>
            {standings.map((team, i) => {
              const wr = calcWinrate(team.wins, team.losses);
              const isPositive = team.streak > 0;
              const streakAbs = Math.abs(team.streak);

              return (
                <tr
                  key={team.id}
                  className={cn(
                    "border-b border-border/50 hover:bg-card-hover transition-colors",
                    i < 3 && "bg-gold/5"
                  )}
                >
                  <td className="py-3 px-4">
                    <span className={cn(
                      "font-bold",
                      i === 0 ? "text-gold" : i === 1 ? "text-muted" : i === 2 ? "text-orange-600" : "text-muted"
                    )}>
                      {i + 1}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-foreground font-medium">{team.name}</span>
                    <span className="text-muted ml-1.5 text-xs">{team.tag}</span>
                  </td>
                  <td className="py-3 px-3 text-center text-gold font-semibold">{team.points}</td>
                  <td className="py-3 px-3 text-center text-foreground">{team.wins + team.losses}</td>
                  <td className="py-3 px-3 text-center text-green">{team.wins}</td>
                  <td className="py-3 px-3 text-center text-red">{team.losses}</td>
                  <td className="py-3 px-3 text-center">
                    <span className={cn(
                      "font-medium",
                      wr >= 60 ? "text-green" : wr >= 40 ? "text-muted" : "text-red"
                    )}>
                      {wr}%
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    {team.streak !== 0 && (
                      <span className={cn(
                        "inline-flex items-center gap-0.5 text-xs font-semibold px-2 py-0.5 rounded-full",
                        isPositive ? "bg-green/10 text-green" : "bg-red/10 text-red"
                      )}>
                        {isPositive ? "▲" : "▼"} {streakAbs}
                        {isPositive ? "W" : "L"}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
