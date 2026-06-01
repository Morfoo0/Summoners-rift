import { Tournament } from "@/types";
import { tournamentBrackets, BracketRound } from "@/lib/mock/tournament-data";
import { cn } from "@/utils/cn";

function MatchCard({ match }: { match: BracketRound["matches"][0] }) {
  const played = match.scoreA !== null && match.scoreB !== null;
  const teamAWon = played && (match.scoreA ?? 0) > (match.scoreB ?? 0);
  const teamBWon = played && (match.scoreB ?? 0) > (match.scoreA ?? 0);

  return (
    <div className="bg-card-hover border border-border rounded-lg p-3 min-w-[200px]">
      <div className={cn(
        "flex items-center justify-between py-1.5 px-2 rounded",
        teamAWon && "bg-gold/10"
      )}>
        <div className="flex items-center gap-2 min-w-0">
          <span className={cn(
            "text-sm font-medium truncate",
            teamAWon ? "text-gold" : "text-foreground"
          )}>
            {match.teamA?.name ?? "TBD"}
          </span>
        </div>
        {match.teamA && (
          <span className={cn(
            "text-sm font-bold ml-2",
            teamAWon ? "text-gold" : "text-muted"
          )}>
            {played ? match.scoreA : "-"}
          </span>
        )}
      </div>
      <div className="flex items-center justify-center py-1">
        <span className="text-[10px] text-muted font-medium uppercase">VS</span>
      </div>
      <div className={cn(
        "flex items-center justify-between py-1.5 px-2 rounded",
        teamBWon && "bg-gold/10"
      )}>
        <div className="flex items-center gap-2 min-w-0">
          <span className={cn(
            "text-sm font-medium truncate",
            teamBWon ? "text-gold" : "text-foreground"
          )}>
            {match.teamB?.name ?? "TBD"}
          </span>
        </div>
        {match.teamB && (
          <span className={cn(
            "text-sm font-bold ml-2",
            teamBWon ? "text-gold" : "text-muted"
          )}>
            {played ? match.scoreB : "-"}
          </span>
        )}
      </div>
    </div>
  );
}

interface TournamentBracketProps {
  tournament: Tournament;
}

export function TournamentBracket({ tournament }: TournamentBracketProps) {
  const bracket = tournamentBrackets[tournament.id];

  if (!bracket || bracket.length === 0) {
    const isRegistration = tournament.status === "REGISTRATION" || tournament.status === "UPCOMING";
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <svg className="size-12 text-muted mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
        <p className="text-muted text-sm font-medium">
          {isRegistration
            ? "Bracket disponible al iniciar el torneo"
            : "Sin fase eliminatoria"}
        </p>
        <p className="text-muted text-xs mt-1">
          {isRegistration
            ? "El bracket se generara cuando cierren las inscripciones."
            : `Este torneo usa formato ${tournament.format === "ROUND_ROBIN" ? "round robin" : tournament.format === "SWISS" ? "suizo" : "especial"}.`}
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto pb-4">
      <div className="flex gap-8 min-w-max">
        {bracket.map((round) => (
          <div key={round.name} className="flex flex-col gap-4 min-w-[220px]">
            <h3 className="text-xs font-bold text-muted uppercase tracking-wider text-center">
              {round.name}
            </h3>
            <div className="flex flex-col gap-3" style={{
              justifyContent: round.matches.length <= 2 ? "center" : "flex-start",
              flex: 1,
            }}>
              {round.matches.map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
