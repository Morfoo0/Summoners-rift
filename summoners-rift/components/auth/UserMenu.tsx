'use client';

import { signOut, useSession } from "next-auth/react";
import Link from "next/link";

export function UserMenu() {
  const { data: session } = useSession();

  if (!session?.user) return null;

  return (
    <div className="p-4 border-t border-border">
      <div className="flex items-center gap-3">
        {session.user.image ? (
          <img
            src={session.user.image}
            alt=""
            className="size-9 rounded-full"
          />
        ) : (
          <div className="size-9 rounded-full bg-border flex items-center justify-center text-sm font-medium text-muted">
            {session.user.name?.[0] ?? "?"}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground truncate">
            {session.user.name ?? "Invocador"}
          </p>
          <p className="text-xs text-muted truncate">
            {session.user.role === "ADMIN" ? "Administrador" : 
             session.user.role === "CAPTAIN" ? "Capitan" : "Jugador"}
          </p>
        </div>
      </div>
      <div className="mt-2 flex flex-col gap-1">
        <Link
          href="/profile"
          className="text-xs text-muted hover:text-foreground transition-colors px-1 py-0.5"
        >
          Mi perfil
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: "/dashboard" })}
          className="text-xs text-left text-muted hover:text-red transition-colors px-1 py-0.5"
        >
          Cerrar sesion
        </button>
      </div>
    </div>
  );
}
