import { getTournament } from "@/lib/mock/tournaments";
import { TournamentRanking } from "@/components/tournaments/TournamentRanking";
import { notFound } from "next/navigation";

export default async function TournamentRankingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tournament = getTournament(id);

  if (!tournament) notFound();

  return <TournamentRanking tournament={tournament} />;
}
