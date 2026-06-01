import { Tournament } from "@/types";
import { tournamentGroups } from "@/lib/mock/tournament-data";

interface TournamentGroupsProps {
  tournament: Tournament;
}

export function TournamentGroups({ tournament }: TournamentGroupsProps) {
  const groups = tournamentGroups[tournament.id];

  if (!groups || groups.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <svg className="size-12 text-muted mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
        <p className="text-muted text-sm font-medium">Sin fase de grupos</p>
        <p className="text-muted text-xs mt-1">
          Este torneo usa formato {tournament.format === "SINGLE_ELIMINATION" ? "de eliminacion simple" : tournament.format === "DOUBLE_ELIMINATION" ? "de doble eliminacion" : tournament.format === "ROUND_ROBIN" ? "round robin" : "suizo"}.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {groups.map((group) => (
        <div key={group.name} className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="px-5 py-3 border-b border-border bg-card-hover">
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wider">{group.name}</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-muted text-xs uppercase tracking-wider">
                  <th className="text-left py-2 px-4 font-medium">#</th>
                  <th className="text-left py-2 px-4 font-medium">Equipo</th>
                  <th className="text-center py-2 px-3 font-medium">PJ</th>
                  <th className="text-center py-2 px-3 font-medium">W</th>
                  <th className="text-center py-2 px-3 font-medium">L</th>
                  <th className="text-center py-2 px-3 font-medium">Pts</th>
                </tr>
              </thead>
              <tbody>
                {[...group.teams]
                  .sort((a, b) => b.points - a.points || b.wins - a.wins)
                  .map((team, i) => (
                    <tr
                      key={team.id}
                      className="border-b border-border/50 hover:bg-card-hover transition-colors"
                    >
                      <td className="py-2.5 px-4 text-muted font-medium">{i + 1}</td>
                      <td className="py-2.5 px-4">
                        <span className="text-foreground font-medium">{team.name}</span>
                        <span className="text-muted ml-1.5 text-xs">{team.tag}</span>
                      </td>
                      <td className="py-2.5 px-3 text-center text-foreground">{team.wins + team.losses}</td>
                      <td className="py-2.5 px-3 text-center text-green">{team.wins}</td>
                      <td className="py-2.5 px-3 text-center text-red">{team.losses}</td>
                      <td className="py-2.5 px-3 text-center text-gold font-semibold">{team.points}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}
