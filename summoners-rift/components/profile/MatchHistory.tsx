import { RiotMatch } from "@/lib/riot";
import { cn } from "@/utils/cn";
import { calcKda, formatDuration } from "@/utils/format";

function timeAgoDate(gameCreation: number): string {
  const diff = Date.now() - gameCreation;
  const days = Math.floor(diff / 86400000);
  if (days > 0) return `hace ${days}d`;
  const hours = Math.floor(diff / 3600000);
  if (hours > 0) return `hace ${hours}h`;
  const min = Math.floor(diff / 60000);
  return `hace ${min}m`;
}

function getGameMode(mode: string): string {
  const modes: Record<string, string> = {
    CLASSIC: "Normal",
    ARAM: "ARAM",
    UR_F: "URF",
    PRACTICETOOL: "Practica",
  };
  return modes[mode] ?? mode;
}

interface MatchHistoryProps {
  matches: RiotMatch[];
  puuid: string;
}

function MatchRow({ match, puuid }: { match: RiotMatch; puuid: string }) {
  const player = match.info.participants.find((p) => p.puuid === puuid);
  if (!player) return null;

  const won = player.win;
  const duration = formatDuration(Math.floor(match.info.gameDuration));
  const kda = calcKda(player.kills, player.deaths, player.assists);
  const cs = player.totalMinionsKilled + player.neutralMinionsKilled;

  return (
    <div className={cn(
      "flex items-center gap-3 px-4 py-3 border-b border-border/50 hover:bg-card-hover transition-colors",
      won ? "bg-green/5" : "bg-red/5"
    )}>
      <div className={cn(
        "w-px h-10 rounded-full shrink-0",
        won ? "bg-green" : "bg-red"
      )} />

      <div className="shrink-0 w-14 text-center">
        <p className="text-xs font-bold text-muted uppercase">
          {getGameMode(match.info.gameMode)}
        </p>
        <p className="text-[10px] text-muted mt-0.5">{timeAgoDate(match.info.gameCreation)}</p>
      </div>

      <div className="shrink-0 flex items-center gap-2 w-32">
        <img
          src={`https://ddragon.leagueoflegends.com/cdn/15.8.1/img/champion/${player.championName}.png`}
          alt={player.championName}
          className="size-8 rounded-full"
        />
        <div>
          <p className="text-sm font-medium text-foreground truncate">{player.championName}</p>
          <p className="text-[10px] text-muted">Nv.{player.champLevel}</p>
        </div>
      </div>

      <div className="flex-1 text-center min-w-0">
        <div className="flex items-center justify-center gap-1">
          <span className="text-sm font-semibold text-foreground">{player.kills}</span>
          <span className="text-sm text-muted">/</span>
          <span className={cn("text-sm font-semibold", player.deaths > 4 ? "text-red" : "text-foreground")}>
            {player.deaths}
          </span>
          <span className="text-sm text-muted">/</span>
          <span className="text-sm font-semibold text-foreground">{player.assists}</span>
        </div>
        <p className="flex items-center justify-center gap-1 mt-0.5">
          <span className={cn(
            "text-xs font-semibold",
            Number(kda) >= 3 ? "text-gold" : Number(kda) >= 1.5 ? "text-foreground" : "text-muted"
          )}>
            {kda} KDA
          </span>
        </p>
      </div>

      <div className="shrink-0 text-right w-16">
        <p className="text-xs text-muted">{cs} CS</p>
        <p className="text-[10px] text-muted">{duration}</p>
      </div>
    </div>
  );
}

export function MatchHistory({ matches, puuid }: MatchHistoryProps) {
  if (!matches || matches.length === 0) {
    return (
      <div className="bg-card border border-border rounded-xl p-5">
        <h3 className="text-sm font-bold text-muted uppercase tracking-wider mb-4">Historial</h3>
        <p className="text-xs text-muted">Sin partidas recientes.</p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <div className="px-5 py-3 border-b border-border">
        <h3 className="text-sm font-bold text-muted uppercase tracking-wider">Historial reciente</h3>
      </div>
      <div>
        {matches.map((m) => (
          <MatchRow key={m.metadata.matchId} match={m} puuid={puuid} />
        ))}
      </div>
    </div>
  );
}
