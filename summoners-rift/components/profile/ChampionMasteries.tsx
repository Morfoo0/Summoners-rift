import { RiotMastery } from "@/lib/riot";
import { getChampionIconUrl, getChampionNameById } from "@/lib/ddragon";
import { cn } from "@/utils/cn";

interface ChampionMasteriesProps {
  masteries: RiotMastery[];
}

function formatPoints(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(0)}k`;
  return String(n);
}

const masteryColors: Record<number, string> = {
  4: "bg-purple",
  5: "bg-blue",
  6: "bg-green/80",
  7: "bg-gold",
  8: "bg-red",
  9: "bg-red",
  10: "bg-red",
};

async function MasteryRow({ mastery }: { mastery: RiotMastery }) {
  const icon = await getChampionIconUrl(mastery.championId);
  const name = await getChampionNameById(mastery.championId);
  const levelColor = masteryColors[mastery.championLevel] ?? "bg-muted";
  const level = mastery.championLevel >= 10 ? "∞" : String(mastery.championLevel);

  return (
    <div className="flex items-center gap-3">
      <div className="relative shrink-0">
        <img src={icon} alt={name} className="size-9 rounded-full" />
        <span className={cn(
          "absolute -bottom-1 -right-1 size-4 rounded-full flex items-center justify-center text-[8px] font-bold text-white",
          levelColor
        )}>
          {level}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">{name}</p>
        <p className="text-xs text-muted">{formatPoints(mastery.championPoints)} pts</p>
      </div>
    </div>
  );
}

export function ChampionMasteries({ masteries }: ChampionMasteriesProps) {
  if (!masteries || masteries.length === 0) {
    return (
      <div className="bg-card border border-border rounded-xl p-5">
        <h3 className="text-sm font-bold text-muted uppercase tracking-wider mb-4">Maestrias</h3>
        <p className="text-xs text-muted">Sin datos de maestria.</p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-xl p-5">
      <h3 className="text-sm font-bold text-muted uppercase tracking-wider mb-4">Top Maestrias</h3>
      <div className="space-y-3">
        {masteries.slice(0, 5).map((m) => (
          <MasteryRow key={m.championId} mastery={m} />
        ))}
      </div>
    </div>
  );
}
