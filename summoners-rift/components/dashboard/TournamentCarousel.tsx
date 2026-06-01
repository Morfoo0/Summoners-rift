'use client';

import { useState, useEffect, useCallback } from "react";
import { Tournament } from "@/types";
import { cn } from "@/utils/cn";

const statusLabels: Record<string, string> = {
  UPCOMING: "Proximamente",
  REGISTRATION: "Inscripciones abiertas",
  ONGOING: "En curso",
  FINISHED: "Finalizado",
};

const statusStyles: Record<string, string> = {
  UPCOMING: "bg-blue/20 text-blue border-blue/30",
  REGISTRATION: "bg-green/20 text-green border-green/30",
  ONGOING: "bg-red/20 text-red border-red/30",
  FINISHED: "bg-muted/20 text-muted border-muted/30",
};

const gameGradients: Record<string, string> = {
  LOL: "from-[#0a1428] via-[#0f1a30] to-[#0a0a0f]",
  WILDRIFT: "from-[#1a0f28] via-[#201a30] to-[#0a0a0f]",
  TFT: "from-[#281a0f] via-[#30251a] to-[#0a0a0f]",
};

const gameAccents: Record<string, string> = {
  LOL: "bg-gold",
  WILDRIFT: "bg-purple",
  TFT: "bg-blue",
};

interface TournamentCarouselProps {
  tournaments: Tournament[];
}

export function TournamentCarousel({ tournaments }: TournamentCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setCurrent(index);
      setTimeout(() => setIsTransitioning(false), 300);
    },
    [isTransitioning]
  );

  const next = useCallback(() => {
    goTo((current + 1) % tournaments.length);
  }, [current, tournaments.length, goTo]);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  if (tournaments.length === 0) return null;

  const t = tournaments[current];

  return (
    <section>
      <div className={cn(
        "relative overflow-hidden rounded-xl border border-border bg-gradient-to-br min-h-[280px]",
        gameGradients[t.game] || "from-[#0a1428] via-[#0f1a30] to-[#0a0a0f]"
      )}>
        <div className={cn(
          "absolute top-0 left-0 w-1 h-full",
          gameAccents[t.game] || "bg-gold"
        )} />

        <div className="relative p-8 flex flex-col justify-between h-full min-h-[280px]">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className={cn(
                  "text-xs font-semibold px-2.5 py-1 rounded-full border",
                  statusStyles[t.status]
                )}>
                  {statusLabels[t.status]}
                </span>
                <span className="text-xs text-muted uppercase tracking-wider">
                  {t.game === "LOL" ? "League of Legends" : t.game === "WILDRIFT" ? "WildRift" : "TFT"}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">
                {t.name}
              </h3>
              <p className="text-sm text-muted max-w-lg">
                {t.description}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between mt-6">
            <div className="flex items-center gap-6 text-sm text-muted">
              <div>
                <span className="text-foreground font-semibold">{t.registeredTeams}</span>
                <span>/{t.maxTeams} equipos</span>
              </div>
              <div>
                {new Date(t.startDate).toLocaleDateString("es", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </div>
              <div className="uppercase text-xs tracking-wider text-muted">{t.region}</div>
            </div>

            {t.status === "REGISTRATION" && (
              <a
                href={`/torneos/${t.id}/grupos`}
                className="px-5 py-2 bg-gold text-background text-sm font-semibold rounded-lg hover:bg-gold/90 transition-colors"
              >
                Inscribirse
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-2 mt-4">
        {tournaments.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={cn(
              "size-2 rounded-full transition-all duration-300",
              i === current
                ? "bg-gold w-6"
                : "bg-border hover:bg-muted"
            )}
          />
        ))}
      </div>
    </section>
  );
}
