import { RadarValues } from "@/lib/radar";
import { ArchetypeResult } from "@/lib/archetypes";

const labels = ["Kills", "Daño", "KP", "Supervivencia", "Vision"];
const axes = 5;
const size = 260;
const center = size / 2;
const radius = 110;

function getPoint(index: number, value: number): { x: number; y: number } {
  const angle = (Math.PI * 2 * index) / axes - Math.PI / 2;
  const r = (value / 100) * radius;
  return {
    x: center + r * Math.cos(angle),
    y: center + r * Math.sin(angle),
  };
}

function getAxisEnd(index: number): { x: number; y: number } {
  const angle = (Math.PI * 2 * index) / axes - Math.PI / 2;
  return {
    x: center + radius * Math.cos(angle),
    y: center + radius * Math.sin(angle),
  };
}

import { AnalysisButton } from "@/components/profile/AnalysisButton";

function RadarChart({ values }: { values: RadarValues }) {
  const vals = [values.kills, values.damage, values.kp, values.survival, values.vision];

  const dataPolygon = vals
    .map((v, i) => {
      const p = getPoint(i, v);
      return `${p.x},${p.y}`;
    })
    .join(" ");

  const levels = [0.25, 0.5, 0.75, 1];
  const levelPolygons = levels.map((level) => {
    const r = radius * level;
    return Array.from({ length: axes }, (_, i) => {
      const angle = (Math.PI * 2 * i) / axes - Math.PI / 2;
      return `${center + r * Math.cos(angle)},${center + r * Math.sin(angle)}`;
    }).join(" ");
  });

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[260px] mx-auto">
      {levelPolygons.map((points, i) => (
        <polygon
          key={i}
          points={points}
          fill="none"
          stroke="#1e1e2e"
          strokeWidth="1"
        />
      ))}

      {Array.from({ length: axes }, (_, i) => {
        const end = getAxisEnd(i);
        return (
          <line
            key={i}
            x1={center}
            y1={center}
            x2={end.x}
            y2={end.y}
            stroke="#1e1e2e"
            strokeWidth="1"
          />
        );
      })}

      <polygon
        points={dataPolygon}
        fill="#c8aa6e"
        fillOpacity="0.25"
        stroke="#c8aa6e"
        strokeWidth="2"
      />

      {vals.map((v, i) => {
        const p = getPoint(i, v);
        return (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r="4"
            fill="#c8aa6e"
            stroke="#0a0a0f"
            strokeWidth="1.5"
          />
        );
      })}

      {labels.map((label, i) => {
        const angle = (Math.PI * 2 * i) / axes - Math.PI / 2;
        const labelR = radius + 24;
        const lx = center + labelR * Math.cos(angle);
        const ly = center + labelR * Math.sin(angle);
        const anchor =
          angle > -0.3 && angle < 0.3
            ? "start"
            : angle > Math.PI - 0.3 || angle < -Math.PI + 0.3
            ? "end"
            : "middle";

        return (
          <text
            key={i}
            x={lx}
            y={ly}
            textAnchor={anchor}
            dominantBaseline="middle"
            className="fill-muted text-[10px]"
          >
            {label}
          </text>
        );
      })}
    </svg>
  );
}

interface PlayerRadarProps {
  values: RadarValues;
  archetype: ArchetypeResult | null;
  name: string;
  tag: string;
  region: string;
}

export function PlayerRadar({ values, archetype, name, tag, region }: PlayerRadarProps) {
  const hasAnalysis = archetype !== null;

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <div className="px-5 py-4 border-b border-border">
        <h3 className="text-sm font-bold text-muted uppercase tracking-wider">Perfil del Jugador</h3>
      </div>

      {!hasAnalysis ? (
        <div className="p-6 flex flex-col items-center text-center">
          <svg className="size-12 text-muted mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
          <p className="text-sm text-foreground font-medium mb-1">
            Descubre tu arquetipo de juego
          </p>
          <p className="text-xs text-muted mb-4 max-w-xs">
            Analizamos tus ultimas partidas para mostrarte tu estilo de juego en un radar de desempeño.
          </p>
          <AnalysisButton name={name} tag={tag} region={region} />
        </div>
      ) : (
        <div className="p-6">
          <div className="flex items-start gap-2 mb-4">
            <div className="size-8 rounded-lg bg-gold/10 flex items-center justify-center text-gold text-lg font-bold shrink-0">
              {archetype.name[0]}
            </div>
            <div>
              <p className="text-xs text-muted uppercase tracking-wider">Arquetipo</p>
              <h3 className="text-lg font-bold text-gold">{archetype.name}</h3>
              <p className="text-sm text-foreground font-medium mt-0.5">
                {archetype.title}
              </p>
              <p className="text-sm text-muted mt-0.5">
                {archetype.description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-5">
            <div>
              <p className="text-xs font-semibold text-green uppercase tracking-wider mb-1.5">Fortalezas</p>
              <ul className="space-y-1">
                {archetype.strengths.map((s, i) => (
                  <li key={i} className="text-xs text-muted flex items-start gap-1.5">
                    <span className="text-green mt-0.5 shrink-0">+</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold text-red uppercase tracking-wider mb-1.5">Debilidades</p>
              <ul className="space-y-1">
                {archetype.weaknesses.map((w, i) => (
                  <li key={i} className="text-xs text-muted flex items-start gap-1.5">
                    <span className="text-red mt-0.5 shrink-0">-</span>
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="text-sm text-foreground leading-relaxed mb-6 italic border-l-2 border-gold pl-3">
            {archetype.summary}
          </p>

          <div className="flex justify-center">
            <RadarChart values={values} />
          </div>

          <div className="grid grid-cols-5 gap-1 mt-4">
            {labels.map((label, i) => {
              const v = [values.kills, values.damage, values.kp, values.survival, values.vision][i];
              return (
                <div key={label} className="text-center">
                  <p className="text-lg font-bold text-foreground">{v}</p>
                  <p className="text-[10px] text-muted">{label}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
