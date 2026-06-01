import { notFound } from "next/navigation";
import { getTournament } from "@/lib/mock/tournaments";
import { TournamentBanner } from "@/components/tournaments/TournamentBanner";
import { TournamentTabs } from "@/components/tournaments/TournamentTabs";

export default async function TournamentLayout({
  params,
  children,
}: {
  params: Promise<{ id: string }>;
  children: React.ReactNode;
}) {
  const { id } = await params;
  const tournament = getTournament(id);

  if (!tournament) notFound();

  return (
    <div className="max-w-6xl">
      <TournamentBanner tournament={tournament} />
      <TournamentTabs tournamentId={id} />
      <div className="mt-6">{children}</div>
    </div>
  );
}
