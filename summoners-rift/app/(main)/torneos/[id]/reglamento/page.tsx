import { getTournament } from "@/lib/mock/tournaments";
import { TournamentRules } from "@/components/tournaments/TournamentRules";
import { notFound } from "next/navigation";

export default async function TournamentRulesPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tournament = getTournament(id);

  if (!tournament) notFound();

  return <TournamentRules tournament={tournament} />;
}
