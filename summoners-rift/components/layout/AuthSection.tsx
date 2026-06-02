'use client';

import { useSession } from "next-auth/react";
import { LoginButton } from "@/components/auth/LoginButton";
import { UserMenu } from "@/components/auth/UserMenu";

export function AuthSection() {
  const { data: session } = useSession();
  const isLoggedIn = !!session?.user;

  if (!isLoggedIn) {
    return (
      <div className="border-t border-border">
        <LoginButton />
      </div>
    );
  }

  return <UserMenu />;
}
