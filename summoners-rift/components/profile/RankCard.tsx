import { RiotLeagueEntry } from "@/lib/riot";
import { cn } from "@/utils/cn";

const tierColors: Record<string, string> = {
  IRON: "#6b7280",
  BRONZE: "#a16207",
  SILVER: "#9ca3af",
  GOLD: "#d97706",
  PLATINUM: "#2980b9",
  EMERALD: "#27ae60",
  DIAMOND: "#7c3aed",
  MASTER: "#c060e0",
  GRANDMASTER: "#e63946",
  CHALLENGER: "#f59e0b",
};

const queueLabels: Record<string, string> = {
  RANKED_SOLO_5x5: "Solo/Duo",
  RANKED_FLEX_SR: "Flex",
};

interface RankCardProps {
  entry: RiotLeagueEntry;
}

export function RankCard({ entry }: RankCardProps) {
  const wr = entry.wins + entry.losses > 0
    ? Math.round((entry.wins / (entry.wins + entry.losses)) * 100)
    : 0;

  const tierName = entry.tier.charAt(0) + entry.tier.slice(1).toLowerCase();
  const color = tierColors[entry.tier] ?? "#9ca3af";

  return (
    <div className="bg-card border border-border rounded-lg p-4 flex-1">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-muted font-medium">
          {queueLabels[entry.queueType] ?? entry.queueType}
        </span>
        {entry.hotStreak && (
          <span className="text-[10px] font-bold text-red bg-red/10 px-1.5 py-0.5 rounded">
            RACHA
          </span>
        )}
      </div>
      <div className="flex items-center gap-3 mb-2">
        <div
          className="size-10 rounded-full flex items-center justify-center text-lg font-bold"
          style={{ backgroundColor: `${color}20`, color }}
        >
          {tierName[0]}
        </div>
        <div>
          <p className="text-lg font-bold text-foreground" style={{ color }}>
            {tierName} {entry.rank}
          </p>
          <p className="text-sm text-muted">{entry.leaguePoints} LP</p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-border text-center">
        <div>
          <p className="text-sm font-semibold text-green">{entry.wins}W</p>
          <p className="text-[10px] text-muted">Victorias</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-red">{entry.losses}L</p>
          <p className="text-[10px] text-muted">Derrotas</p>
        </div>
        <div>
          <p className={cn(
            "text-sm font-semibold",
            wr >= 50 ? "text-green" : "text-red"
          )}>
            {wr}%
          </p>
          <p className="text-[10px] text-muted">Winrate</p>
        </div>
      </div>
    </div>
  );
}
