import { RiotSummoner } from "@/lib/riot";
import { getProfileIconUrl } from "@/lib/ddragon";

interface ProfileHeaderProps {
  summoner: RiotSummoner;
  gameName: string;
  tagLine: string;
}

export async function ProfileHeader({ summoner, gameName, tagLine }: ProfileHeaderProps) {
  const iconUrl = await getProfileIconUrl(summoner.profileIconId);

  return (
    <div className="flex items-center gap-4 bg-card border border-border rounded-xl p-5">
      <div className="relative shrink-0">
        <img
          src={iconUrl}
          alt="Profile Icon"
          className="size-16 rounded-full border-2 border-gold"
        />
        <span className="absolute -bottom-1 -right-1 bg-card-hover border border-border rounded-full px-1.5 py-0.5 text-[10px] font-bold text-gold">
          {summoner.summonerLevel}
        </span>
      </div>
      <div>
        <h2 className="text-xl font-bold text-foreground">
          {gameName}
          <span className="text-muted font-normal">#{tagLine}</span>
        </h2>
        <p className="text-xs text-muted mt-0.5">Nivel {summoner.summonerLevel}</p>
      </div>
    </div>
  );
}
