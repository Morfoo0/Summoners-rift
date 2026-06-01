import { Announcement } from "@/types";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { cn } from "@/utils/cn";
import { timeAgo } from "@/utils/format";

const typeConfig: Record<string, { icon: string; border: string; bg: string; label: string }> = {
  INFO: {
    icon: "i",
    border: "border-l-blue",
    bg: "bg-blue/10",
    label: "Info",
  },
  WARNING: {
    icon: "!",
    border: "border-l-red",
    bg: "bg-red/10",
    label: "Aviso",
  },
  MVP: {
    icon: "*",
    border: "border-l-gold",
    bg: "bg-gold/10",
    label: "MVP",
  },
  RESULT: {
    icon: "W",
    border: "border-l-green",
    bg: "bg-green/10",
    label: "Resultado",
  },
};

interface NewsFeedProps {
  announcements: Announcement[];
}

export function NewsFeed({ announcements }: NewsFeedProps) {
  if (announcements.length === 0) {
    return (
      <section>
        <SectionHeader title="Noticias" />
        <p className="text-muted text-sm">No hay anuncios por el momento.</p>
      </section>
    );
  }

  return (
    <section>
      <SectionHeader
        title="Noticias"
        description="Anuncios, resultados y novedades de los torneos"
      />
      <div className="space-y-3">
        {announcements.map((a) => {
          const config = typeConfig[a.type] || typeConfig.INFO;
          return (
            <div
              key={a.id}
              className={cn(
                "bg-card border border-border rounded-lg p-4 border-l-4 hover:bg-card-hover transition-colors",
                config.border
              )}
            >
              <div className="flex items-start gap-3">
                <div className={cn(
                  "size-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0",
                  config.bg,
                  config.border === "border-l-blue" ? "text-blue" :
                  config.border === "border-l-red" ? "text-red" :
                  config.border === "border-l-gold" ? "text-gold" :
                  "text-green"
                )}>
                  {config.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={cn(
                      "text-xs font-semibold px-2 py-0.5 rounded-full",
                      config.bg,
                      config.border === "border-l-blue" ? "text-blue" :
                      config.border === "border-l-red" ? "text-red" :
                      config.border === "border-l-gold" ? "text-gold" :
                      "text-green"
                    )}>
                      {config.label}
                    </span>
                    <span className="text-xs text-muted">{timeAgo(a.createdAt)}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-foreground">
                    {a.title}
                  </h4>
                  <p className="text-sm text-muted mt-1 line-clamp-2">
                    {a.body}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
