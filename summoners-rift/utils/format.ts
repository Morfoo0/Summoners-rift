export function calcWinrate(wins: number, losses: number): number {
  const total = wins + losses;
  if (total === 0) return 0;
  return Math.round((wins / total) * 100);
}

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function calcKda(k: number, d: number, a: number): string {
  if (d === 0) return "Perfect";
  return ((k + a) / d).toFixed(1);
}

export function getRankColor(tier: string): string {
  const colors: Record<string, string> = {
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
  return colors[tier] ?? "#9ca3af";
}

export function formatTier(tier: string, rank: string, lp: number): string {
  const noRank = ["MASTER", "GRANDMASTER", "CHALLENGER"];
  const tierEs: Record<string, string> = {
    IRON: "Hierro", BRONZE: "Bronce", SILVER: "Plata",
    GOLD: "Oro", PLATINUM: "Platino", EMERALD: "Esmeralda",
    DIAMOND: "Diamante", MASTER: "Master",
    GRANDMASTER: "Gran Maestro", CHALLENGER: "Challenger",
  };
  const name = tierEs[tier] ?? tier;
  if (noRank.includes(tier)) return `${name} · ${lp} LP`;
  return `${name} ${rank} · ${lp} LP`;
}

export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("es", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 60) return `hace ${m}m`;
  const h = Math.floor(m / 60);
  if (h < 24) return `hace ${h}h`;
  return `hace ${Math.floor(h / 24)}d`;
}