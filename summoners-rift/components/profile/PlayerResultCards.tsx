'use client';

import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useLang } from "@/components/layout/LanguageProvider";
import { cn } from "@/utils/cn";

interface PlayerResultCardsProps {
  name: string;
  tag: string;
  region: string;
}

export function PlayerResultCards({ name, tag, region }: PlayerResultCardsProps) {
  const router = useRouter();
  const { data: session } = useSession();
  const { t } = useLang();
  const qs = `name=${encodeURIComponent(name)}&tag=${encodeURIComponent(tag)}&region=${region}`;
  const role = session?.user?.role;
  const canScout = role === "ADMIN" || role === "CAPTAIN";

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card
        title={t("playerSoloQ")}
        description={t("playerSoloQDesc")}
        badge="SoloQ"
        badgeStyle="text-muted border-border"
        onClick={() => router.push(`/jugadores/soloq?${qs}`)}
      />
      <Card
        title={t("playerCompetitive")}
        description={t("playerCompetitiveDesc")}
        badge="Torneos"
        badgeStyle="text-muted border-border"
        onClick={() => router.push(`/jugadores/competitivo?${qs}`)}
      />
      <Card
        title={t("playerRecruitment")}
        description={t("playerRecruitmentDesc")}
        badge={canScout ? "Visible" : t("recruitmentPrivate")}
        badgeStyle={canScout ? "text-green border-green/30" : "text-muted border-border"}
        icon={!canScout ? <LockIcon /> : undefined}
        onClick={() => router.push(`/jugadores/reclutamiento?${qs}`)}
      />
    </div>
  );
}

function Card({
  title,
  description,
  badge,
  badgeStyle,
  icon,
  onClick,
}: {
  title: string;
  description: string;
  badge: string;
  badgeStyle: string;
  icon?: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className="bg-card border border-border rounded-xl p-5 hover:bg-card-hover hover:border-gold/30 transition-all cursor-pointer group"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          {icon}
          <h3 className="text-base font-bold text-foreground group-hover:text-gold transition-colors">
            {title}
          </h3>
        </div>
        <span className={cn(
          "text-[10px] font-semibold bg-card-hover border rounded-full px-2 py-0.5 uppercase",
          badgeStyle
        )}>
          {badge}
        </span>
      </div>
      <p className="text-xs text-muted mb-3">{description}</p>
      <span className="text-xs font-medium text-gold group-hover:underline">
        Ver detalles →
      </span>
    </div>
  );
}

function LockIcon() {
  return (
    <svg className="size-4 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}
