'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/utils/cn";

const tabs = [
  { href: "grupos", label: "Grupos" },
  { href: "ranking", label: "Ranking" },
  { href: "bracket", label: "Bracket" },
  { href: "reglamento", label: "Reglamento" },
];

interface TournamentTabsProps {
  tournamentId: string;
}

export function TournamentTabs({ tournamentId }: TournamentTabsProps) {
  const pathname = usePathname();
  const segments = pathname.split("/");
  const activeTab = segments[segments.length - 1];

  return (
    <div className="border-b border-border mt-6">
      <nav className="flex gap-0 -mb-px">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.href;
          return (
            <Link
              key={tab.href}
              href={`/torneos/${tournamentId}/${tab.href}`}
              className={cn(
                "px-6 py-3 text-sm font-medium border-b-2 transition-colors",
                isActive
                  ? "border-gold text-gold"
                  : "border-transparent text-muted hover:text-foreground hover:border-muted"
              )}
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
