import { Tournament } from "@/types";

interface TournamentRulesProps {
  tournament: Tournament;
}

function renderMarkdown(text: string) {
  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (/^###\s/.test(line)) {
      const content = line.replace(/^###\s/, "");
      elements.push(
        <h3 key={i} className="text-base font-semibold text-foreground mt-4 mb-1">
          {content}
        </h3>
      );
    } else if (/^##\s/.test(line)) {
      const content = line.replace(/^##\s/, "");
      elements.push(
        <h2 key={i} className="text-lg font-bold text-foreground mt-6 mb-2">
          {content}
        </h2>
      );
    } else if (/^[-\*]\s/.test(line)) {
      elements.push(
        <li key={i} className="text-sm text-muted ml-4 list-disc">
          {line.replace(/^[-\*]\s/, "")}
        </li>
      );
    } else if (/^\d+\.\s/.test(line)) {
      elements.push(
        <li key={i} className="text-sm text-muted ml-4 list-decimal">
          {line.replace(/^\d+\.\s/, "")}
        </li>
      );
    } else if (line.trim() === "") {
      elements.push(<div key={i} className="h-2" />);
    } else if (/\*\*.*\*\*/.test(line)) {
      const parts = line.split(/(\*\*.*?\*\*)/g);
      elements.push(
        <p key={i} className="text-sm text-muted">
          {parts.map((part, j) =>
            part.startsWith("**") && part.endsWith("**") ? (
              <strong key={j} className="text-foreground">{part.slice(2, -2)}</strong>
            ) : (
              part
            )
          )}
        </p>
      );
    } else {
      elements.push(
        <p key={i} className="text-sm text-muted">{line}</p>
      );
    }
    i++;
  }

  return elements;
}

export function TournamentRules({ tournament }: TournamentRulesProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="prose prose-invert prose-sm max-w-none">
        {renderMarkdown(tournament.rules)}
      </div>
    </div>
  );
}
