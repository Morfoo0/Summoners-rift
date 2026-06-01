'use client';

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { regionLabels } from "@/lib/regions";
import { cn } from "@/utils/cn";

interface SearchBarProps {
  variant?: "full" | "compact";
}

export function SearchBar({ variant = "full" }: SearchBarProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [tag, setTag] = useState("");
  const [region, setRegion] = useState("la1");
  const [expanded, setExpanded] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (expanded && inputRef.current) {
      inputRef.current.focus();
    }
  }, [expanded]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const n = name.trim();
    const t = tag.trim();
    if (!n || !t) return;
    router.push(`/jugadores?name=${encodeURIComponent(n)}&tag=${encodeURIComponent(t)}&region=${region}`);
  }

  if (variant === "compact") {
    return (
      <div className="px-3 py-2">
        {!expanded ? (
          <button
            onClick={() => setExpanded(true)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted hover:text-foreground hover:bg-card-hover w-full transition-colors"
          >
            <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            Buscar
          </button>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-2">
            <div className="flex items-center gap-1">
              <input
                ref={inputRef}
                type="text"
                placeholder="summer#LAN1"
                value={name}
                onChange={(e) => {
                  const v = e.target.value;
                  const hash = v.indexOf("#");
                  if (hash >= 0) {
                    setName(v.slice(0, hash));
                    setTag(v.slice(hash + 1));
                  } else {
                    setName(v);
                  }
                }}
                className="w-full bg-card-hover border border-border rounded-lg px-2.5 py-1.5 text-sm text-foreground placeholder:text-muted outline-none focus:border-gold/50"
              />
              <button
                type="button"
                onClick={() => { setExpanded(false); setName(""); setTag(""); }}
                className="text-muted hover:text-foreground p-1"
              >
                <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6 6 18" /><path d="m6 6 12 12" />
                </svg>
              </button>
            </div>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="w-full bg-card-hover border border-border rounded-lg px-2.5 py-1.5 text-xs text-muted outline-none"
            >
              {Object.entries(regionLabels).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
            <button
              type="submit"
              className="w-full bg-gold text-background text-xs font-semibold rounded-lg py-1.5 hover:bg-gold/90 transition-colors"
            >
              Buscar
            </button>
          </form>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3">
      <svg className="size-5 text-muted shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <div className="flex-1 flex items-center gap-2">
          <input
            type="text"
            placeholder="summer"
            value={name}
          onChange={(e) => {
            const v = e.target.value;
            const hash = v.indexOf("#");
            if (hash >= 0) {
              setName(v.slice(0, hash));
              setTag(v.slice(hash + 1));
            } else {
              setName(v);
            }
          }}
          className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted outline-none"
        />
        <span className="text-muted text-sm hidden sm:inline">#</span>
        <input
          type="text"
          placeholder="LAN1"
          value={tag}
          onChange={(e) => setTag(e.target.value)}
          className="w-16 sm:w-24 bg-transparent text-sm text-foreground placeholder:text-muted outline-none"
        />
      </div>
      <select
        value={region}
        onChange={(e) => setRegion(e.target.value)}
        className="bg-card-hover border border-border rounded-lg px-2.5 py-1.5 text-xs text-muted outline-none"
      >
        {Object.entries(regionLabels).map(([k, v]) => (
          <option key={k} value={k}>{v}</option>
        ))}
      </select>
      <button
        type="submit"
        className={cn(
          "px-5 py-2 bg-gold text-background text-sm font-semibold rounded-lg hover:bg-gold/90 transition-colors shrink-0",
          !(name && tag) && "opacity-50 pointer-events-none"
        )}
        disabled={!(name && tag)}
      >
        Buscar
      </button>
    </form>
  );
}
