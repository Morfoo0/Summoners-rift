'use client';

import { useRouter } from "next/navigation";

interface PlayerResultCardsProps {
  name: string;
  tag: string;
  region: string;
}

export function PlayerResultCards({ name, tag, region }: PlayerResultCardsProps) {
  const router = useRouter();
  const qs = `name=${encodeURIComponent(name)}&tag=${encodeURIComponent(tag)}&region=${region}`;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card
        title="SoloQ"
        description="Estadisticas de Solo/Duo, radar de desempeño, arquetipo y maestrias."
        badge="Público"
        onClick={() => router.push(`/jugadores/soloq?${qs}`)}
      />
      <Card
        title="Competitivo"
        description="Rendimiento en torneos de Summoners Rift, radar competitivo e historial."
        badge="Torneos"
        onClick={() => router.push(`/jugadores/competitivo?${qs}`)}
      />
    </div>
  );
}

function Card({
  title,
  description,
  badge,
  onClick,
}: {
  title: string;
  description: string;
  badge: string;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className="bg-card border border-border rounded-xl p-5 hover:bg-card-hover hover:border-gold/30 transition-all cursor-pointer group"
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-base font-bold text-foreground group-hover:text-gold transition-colors">
          {title}
        </h3>
        <span className="text-[10px] font-semibold text-muted bg-card-hover border border-border rounded-full px-2 py-0.5 uppercase">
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
