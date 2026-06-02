import { CompetitiveRadarValues } from "@/lib/competitive-radar";

export interface CompArchetypeResult {
  name: string;
  title: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  summary: string;
}

export function getCompArchetype(v: CompetitiveRadarValues): CompArchetypeResult {
  const archetypes: { name: string; title: string; description: string; check: () => boolean }[] = [
    {
      name: "Estrella",
      title: "La Diferencia",
      description: "Domina en el escenario competitivo. Cuando su equipo lo necesita, responde.",
      check: () => v.impact >= 70 && v.pressure >= 60,
    },
    {
      name: "Ancla",
      title: "La Roca del Equipo",
      description: "Nunca baja su nivel. Partido tras partido, siempre rinde al maximo.",
      check: () => v.consistency >= 70 && v.survival >= 60,
    },
    {
      name: "Comodin",
      title: "El Multitool",
      description: "Juega donde sea necesario. Su versatilidad es su mayor arma.",
      check: () => v.adaptability >= 65,
    },
    {
      name: "General",
      title: "La Estrategia",
      description: "Controla el ritmo del juego. Sus decisiones definen el resultado.",
      check: () => v.impact >= 55 && v.pressure >= 55 && v.consistency >= 50,
    },
    {
      name: "Escudo",
      title: "El Muro",
      description: "Casi imposible de quebrar. Rara vez entrega ventajas y siempre esta para su equipo.",
      check: () => v.survival >= 65 && v.consistency >= 55,
    },
  ];

  const match = archetypes.find((a) => a.check());

  if (!match) {
    const { strengths, weaknesses } = getCompStrengthsWeaknesses(v);
    return {
      name: "Versatil",
      title: "El Comodin",
      description: "Se adapta a lo que el equipo necesita en cada partida.",
      strengths,
      weaknesses,
      summary: "Eres un jugador versatil en el ambito competitivo. No destacas en un area especifica pero mantienes un rendimiento solido. Encontrar tu rol ideal dentro del equipo potenciara tus habilidades.",
    };
  }

  const { strengths, weaknesses } = getCompStrengthsWeaknesses(v);

  const summaries: Record<string, string> = {
    Estrella: `Eres una ${match.name.toLowerCase()}. Tu impacto en las partidas es innegable: cuando el juego esta apretado, apareces. Tu equipo confia en ti para inclinar la balanza. Cuidado con la inconsistencia en dias malos — si logras mantener este nivel siempre, seras imparable.`,
    Ancla: `Eres el ${match.name.toLowerCase()} del equipo. Tu regularidad es tu superpoder. En un entorno donde todos fluctuan, tu te mantienes firme. Los capitanes te quieren en su equipo porque saben que pueden contar contigo pase lo que pase.`,
    Comodin: `Eres un ${match.name.toLowerCase()}. Tu capacidad de jugar multiples roles y campeones te hace invaluable para cualquier equipo. Los rivales no pueden prepararse contra alguien que puede adaptarse a cualquier situacion.`,
    General: `Eres un ${match.name.toLowerCase()}. Tu lectura del juego y tu capacidad de presionar en los momentos clave definen tu estilo. No solo juegas bien — haces que tu equipo juegue mejor.`,
    Escudo: `Eres un ${match.name.toLowerCase()}. Tu supervivencia es extraordinaria. Rara vez regalas ventajas y siempre estas en posicion de ayudar a tu equipo. Si aumentas tu impacto ofensivo, serias un jugador completo.`,
  };

  return {
    name: match.name,
    title: match.title,
    description: match.description,
    strengths,
    weaknesses,
    summary: summaries[match.name] ?? `Eres un ${match.name.toLowerCase()}. Tu estilo competitivo tiene caracteristicas unicas que te hacen valioso para cualquier equipo.`,
  };
}

function getCompStrengthsWeaknesses(v: CompetitiveRadarValues): {
  strengths: string[];
  weaknesses: string[];
} {
  const s: string[] = [];
  const w: string[] = [];

  if (v.impact >= 60) s.push("Alto impacto en partidas");
  if (v.impact <= 35) w.push("Bajo impacto en el resultado");
  if (v.consistency >= 60) s.push("Rendimiento regular");
  if (v.consistency <= 35) w.push("Inconsistente entre partidas");
  if (v.adaptability >= 60) s.push("Gran versatilidad");
  if (v.adaptability <= 35) w.push("Poca adaptabilidad");
  if (v.pressure >= 60) s.push("Genera presion constante");
  if (v.pressure <= 35) w.push("Baja generacion de presion");
  if (v.survival >= 60) s.push("Excelente supervivencia");
  if (v.survival <= 35) w.push("Muere con frecuencia");

  if (s.length === 0) s.push("Rendimiento solido");
  if (w.length === 0) w.push("Sin debilidades marcadas");

  return { strengths: s, weaknesses: w };
}
