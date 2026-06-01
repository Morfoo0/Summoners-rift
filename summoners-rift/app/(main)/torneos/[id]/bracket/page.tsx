import { getTournament } from "@/lib/mock/tournaments";
import { TournamentBracket } from "@/components/tournaments/TournamentBracket";
import { notFound } from "next/navigation";

export default async function TournamentBracketPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tournament = getTournament(id);

  if (!tournament) notFound();

  return <TournamentBracket tournament={tournament} />;
}
