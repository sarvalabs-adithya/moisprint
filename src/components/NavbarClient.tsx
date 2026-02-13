"use client";

import Link from "next/link";
import ConnectButton from "./ConnectButton";
import { useProgress } from "@/context/ProgressContext";

export default function NavbarClient() {
  const { totalXP } = useProgress();

  return (
    <div className="flex items-center gap-4">
      <Link
        href="/challenges"
        className="text-sm text-zinc-400 hover:text-moi-green transition-colors font-heading"
      >
        Challenges
      </Link>

      {/* XP badge */}
      {totalXP > 0 && (
        <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono text-moi-green/70 border border-moi-green/20 rounded-lg px-2.5 py-1">
          <span className="font-bold text-moi-green">{totalXP}</span>
          <span>XP</span>
        </div>
      )}

      <ConnectButton />
    </div>
  );
}
