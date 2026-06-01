'use client';

import { Vod } from "@/types";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { cn } from "@/utils/cn";

function formatViewers(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  return `${m} min`;
}

interface LiveStreamsProps {
  streams: Vod[];
}

export function LiveStreams({ streams }: LiveStreamsProps) {
  if (streams.length === 0) {
    return (
      <section>
        <SectionHeader title="En Vivo" />
        <p className="text-muted text-sm">No hay transmisiones en este momento.</p>
      </section>
    );
  }

  return (
    <section>
      <SectionHeader
        title="En Vivo"
        description="Transmisiones activas de los torneos"
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {streams.map((s) => (
          <div
            key={s.id}
            className={cn(
              "bg-card border rounded-lg overflow-hidden",
              s.isLive ? "border-red/50" : "border-border"
            )}
          >
            <div className="relative aspect-video bg-[#0a0a0f] flex items-center justify-center">
              {s.isLive ? (
                <iframe
                  src={s.streamUrl}
                  className="absolute inset-0 w-full h-full"
                  allowFullScreen
                  title={s.title}
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-muted">
                  <svg className="size-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                  <span className="text-sm">Transmision no disponible</span>
                  {s.duration && (
                    <span className="text-xs">{formatDuration(s.duration)}</span>
                  )}
                </div>
              )}
              {s.isLive && (
                <span className="absolute top-3 left-3 flex items-center gap-1.5 px-2 py-1 rounded-md bg-red text-white text-xs font-semibold">
                  <span className="size-1.5 rounded-full bg-white animate-pulse" />
                  EN VIVO
                </span>
              )}
              {s.viewerCount && s.isLive && (
                <span className="absolute bottom-3 right-3 px-2 py-1 rounded-md bg-black/70 text-white text-xs font-medium">
                  {formatViewers(s.viewerCount)} espectadores
                </span>
              )}
            </div>
            <div className="p-3">
              <h4 className="text-sm font-medium text-foreground truncate">
                {s.title}
              </h4>
              <p className="text-xs text-muted mt-1">
                {s.game === "LOL" ? "League of Legends" : s.game === "WILDRIFT" ? "WildRift" : "TFT"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
