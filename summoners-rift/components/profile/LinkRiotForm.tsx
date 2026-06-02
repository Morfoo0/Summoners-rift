'use client';

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { regionLabels } from "@/lib/regions";

export function LinkRiotForm() {
  const { data: session, update } = useSession();
  const router = useRouter();
  const [input, setInput] = useState("");
  const [region, setRegion] = useState("la1");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleLink() {
    const hash = input.indexOf("#");
    const gameName = hash >= 0 ? input.slice(0, hash).trim() : input.trim();
    const tagLine = hash >= 0 ? input.slice(hash + 1).trim() : "";

    if (!gameName || !tagLine || !session?.user) return;
    setStatus("loading");
    setErrorMsg("");

    const res = await fetch("/api/link-riot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ gameName, tagLine, region }),
    });

    if (res.ok) {
      setStatus("done");
      await update();
      router.refresh();
    } else {
      const data = await res.json();
      setErrorMsg(data.error ?? "Error al vincular. Intenta de nuevo.");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="bg-green/10 border border-green/30 rounded-lg p-4 text-center">
        <p className="text-sm font-medium text-green">Cuenta de Riot vinculada!</p>
        <p className="text-xs text-muted mt-1">Tu perfil ahora muestra tus datos de League of Legends.</p>
      </div>
    );
  }

  const hash = input.indexOf("#");
  const canSubmit = hash >= 0 && input.slice(0, hash).trim() && input.slice(hash + 1).trim();

  return (
    <div className="bg-card border border-border rounded-xl p-5">
      <h3 className="text-sm font-bold text-muted uppercase tracking-wider mb-3">Vincular cuenta de Riot</h3>
      <p className="text-xs text-muted mb-4">
        Busca tu invocador y confirma que eres tu para vincular tu cuenta de Riot a tu perfil.
      </p>

      <div className="flex items-center gap-2 mb-3">
        <input
          type="text"
          placeholder="summer#LAN1"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 bg-card-hover border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted outline-none focus:border-gold/50"
        />
      </div>

      <div className="flex items-center gap-2 mb-4">
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="bg-card-hover border border-border rounded-lg px-3 py-2 text-xs text-muted outline-none"
        >
          {Object.entries(regionLabels).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
        <button
          onClick={handleLink}
          disabled={!canSubmit || status === "loading"}
          className="px-4 py-2 bg-gold text-background text-sm font-semibold rounded-lg hover:bg-gold/90 transition-colors disabled:opacity-50"
        >
          {status === "loading" ? "Vinculando..." : "Vincular"}
        </button>
      </div>

      {status === "error" && errorMsg && (
        <p className="text-xs text-red">{errorMsg}</p>
      )}
    </div>
  );
}
