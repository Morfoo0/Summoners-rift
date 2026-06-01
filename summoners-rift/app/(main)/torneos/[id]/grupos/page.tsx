import { getTournament } from "@/lib/mock/tournaments";
import { TournamentGroups } from "@/components/tournaments/TournamentGroups";
import { notFound } from "next/navigation";

export default async function TournamentGroupsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tournament = getTournament(id);

  if (!tournament) notFound();

  return <TournamentGroups tournament={tournament} />;
}
