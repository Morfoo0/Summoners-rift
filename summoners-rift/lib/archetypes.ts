import { RadarValues } from "@/lib/radar";

export interface ArchetypeResult {
  name: string;
  title: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  summary: string;
}

export function getArchetype(v: RadarValues): ArchetypeResult {
  const archetypes: {
    name: string;
    title: string;
    description: string;
    check: () => boolean;
  }[] = [
    {
      name: "Asesino",
      title: "El Cazador Solitario",
      description: "Busca ventajas individuales y convierte oportunidades en asesinatos.",
      check: () => v.kills >= 60 && v.damage >= 60 && v.survival <= 50,
    },
    {
      name: "Estratega",
      title: "La Mente del Mapa",
      description: "Gana partidas controlando informacion y coordinando jugadas.",
      check: () => v.vision >= 60 && v.kp >= 60 && v.survival >= 50,
    },
    {
      name: "Luchador",
      title: "El Motor del Equipo",
      description: "Siempre esta peleando, genera presion constante aunque asuma riesgos.",
      check: () => v.damage >= 50 && v.kills >= 35 && v.survival >= 30,
    },
    {
      name: "Guardian",
      title: "El Pilar del Equipo",
      description: "Prioriza el exito del equipo sobre las estadisticas individuales.",
      check: () => v.kp >= 60 && v.vision >= 45 && v.survival >= 35,
    },
    {
      name: "Fantasma",
      title: "La Sombra Constante",
      description: "Rara vez entrega ventajas al enemigo, pero participa menos en las peleas.",
      check: () => v.survival >= 60 && v.kp <= 40,
    },
  ];

  const match = archetypes.find((a) => a.check());

  if (!match) {
    return getBalancedArchetype(v);
  }

  const { strengths, weaknesses } = getStrengthsWeaknesses(v);

  return {
    name: match.name,
    title: match.title,
    description: match.description,
    strengths,
    weaknesses,
    summary: buildSummary(match.name, strengths, weaknesses),
  };
}

function getBalancedArchetype(v: RadarValues): ArchetypeResult {
  const { strengths, weaknesses } = getStrengthsWeaknesses(v);

  return {
    name: "Versatil",
    title: "El Comodin",
    description: "Se adapta a lo que el equipo necesita en cada partida.",
    strengths,
    weaknesses,
    summary: "Eres un jugador versatil. No destacas en un area especifica pero tampoco tienes debilidades marcadas. Especializarte en un estilo de juego podria llevarte al siguiente nivel.",
  };
}

function getStrengthsWeaknesses(v: RadarValues): {
  strengths: string[];
  weaknesses: string[];
} {
  const strengths: string[] = [];
  const weaknesses: string[] = [];

  if (v.kills >= 60) strengths.push("Alta capacidad ofensiva");
  if (v.kills <= 30) weaknesses.push("Pocos asesinatos");

  if (v.damage >= 60) strengths.push("Alto impacto en peleas");
  if (v.damage <= 30) weaknesses.push("Bajo daño en combate");

  if (v.kp >= 60) strengths.push("Alta participacion en jugadas");
  if (v.kp <= 30) weaknesses.push("Poca participacion en equipo");

  if (v.survival >= 60) strengths.push("Excelente supervivencia");
  if (v.survival <= 30) weaknesses.push("Muere con frecuencia");

  if (v.vision >= 60) strengths.push("Gran control de vision");
  if (v.vision <= 30) weaknesses.push("Poco control de mapa");

  if (strengths.length === 0) strengths.push("Estilo balanceado");
  if (weaknesses.length === 0) weaknesses.push("Sin debilidades marcadas");

  return { strengths, weaknesses };
}

function buildSummary(
  archetype: string,
  strengths: string[],
  weaknesses: string[]
): string {
  const summaries: Record<string, string> = {
    Asesino: `Eres un ${archetype}. Tu mayor fortaleza es ${strengths[0]?.toLowerCase() || "tu capacidad ofensiva"}. Si trabajas en ${weaknesses[0]?.toLowerCase() || "tu vision de mapa"}, podrias convertirte en un jugador mucho mas completo.`,
    Estratega: `Eres un ${archetype}. Tu mayor aporte es la informacion que generas para tu equipo. Participas constantemente en las jugadas y rara vez entregas ventajas. Si mejoras tu impacto de daño en peleas grupales, podrias convertirte en un jugador mucho mas influyente.`,
    Luchador: `Eres un ${archetype}. ${strengths[0] || "Generas presion constante"}. ${weaknesses[0] ? `Cuidado con ${weaknesses[0].toLowerCase()}.` : ""} Con mas control de mapa, tu agresividad seria aun mas efectiva.`,
    Guardian: `Eres un ${archetype}. ${strengths[0] || "Pones al equipo primero"}. ${weaknesses[0] ? `Podrias mejorar en ${weaknesses[0].toLowerCase()}.` : ""} Tu compromiso con el equipo es tu mayor activo.`,
    Fantasma: `Eres un ${archetype}. ${strengths[0] || "Eres dificil de cazar"}. ${weaknesses[0] ? `Intenta involucrarte mas: ${weaknesses[0].toLowerCase()}.` : ""} Tu consistencia es valiosa, pero participar mas te hara destacar.`,
  };
  return summaries[archetype] ?? `Eres un jugador versatil. No destacas en un area especifica pero tampoco tienes debilidades marcadas. Especializarte en un estilo de juego podria llevarte al siguiente nivel.`;
}
