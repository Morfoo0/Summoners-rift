'use client';

import { useRouter } from "next/navigation";

interface AnalysisButtonProps {
  name: string;
  tag: string;
  region: string;
}

export function AnalysisButton({ name, tag, region }: AnalysisButtonProps) {
  const router = useRouter();

  function handleClick() {
    router.push(
      `/jugadores/soloq?name=${encodeURIComponent(name)}&tag=${encodeURIComponent(tag)}&region=${region}&analyze=1`
    );
  }

  return (
    <button
      onClick={handleClick}
      className="px-5 py-2.5 bg-gold text-background text-sm font-semibold rounded-lg hover:bg-gold/90 transition-colors"
    >
      Generar analisis del jugador
    </button>
  );
}
