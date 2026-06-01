import { Announcement } from "@/types";

export const mockAnnouncements: Announcement[] = [
  {
    id: "a1",
    title: "Inscripciones abiertas - WildRift Clash",
    body: "Ya estan abiertas las inscripciones para el torneo WildRift Clash. Los equipos pueden registrarse hasta el 15 de junio.",
    type: "INFO",
    createdAt: new Date(Date.now() - 2 * 3600000).toISOString(),
  },
  {
    id: "a2",
    title: "MVP de la jornada: Ember del equipo Dragon",
    body: "Ember se lleva el MVP de los cuartos de final con un KDA de 12/2/8 en la serie contra Fenix Esports.",
    type: "MVP",
    createdAt: new Date(Date.now() - 8 * 3600000).toISOString(),
  },
  {
    id: "a3",
    title: "Resultados: Cuartos de Final",
    body: "Dragones del Nexo y Sombras del Vacio avanzan a semifinales. Revisa los brackets completos en la seccion de torneos.",
    type: "RESULT",
    createdAt: new Date(Date.now() - 24 * 3600000).toISOString(),
  },
  {
    id: "a4",
    title: "Mantenimiento programado",
    body: "La plataforma estara en mantenimiento el domingo 1 de junio de 2:00 AM a 6:00 AM. Los torneos no se veran afectados.",
    type: "WARNING",
    createdAt: new Date(Date.now() - 48 * 3600000).toISOString(),
  },
];
