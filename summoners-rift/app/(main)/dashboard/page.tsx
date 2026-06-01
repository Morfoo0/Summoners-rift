import { mockTournaments } from "@/lib/mock/tournaments";
import { mockMatches } from "@/lib/mock/matches";
import { mockStreams } from "@/lib/mock/streams";
import { mockAnnouncements } from "@/lib/mock/announcements";
import { TournamentCarousel } from "@/components/dashboard/TournamentCarousel";
import { UpcomingMatches } from "@/components/dashboard/UpcomingMatches";
import { LiveStreams } from "@/components/dashboard/LiveStreams";
import { NewsFeed } from "@/components/dashboard/NewsFeed";
import { SearchBar } from "@/components/profile/SearchBar";

export default function DashboardPage() {
  return (
    <div className="max-w-6xl space-y-10">
      <SearchBar variant="full" />
      <TournamentCarousel tournaments={mockTournaments} />
      <UpcomingMatches matches={mockMatches} />
      <LiveStreams streams={mockStreams} />
      <NewsFeed announcements={mockAnnouncements} />
    </div>
  );
}
