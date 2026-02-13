"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { useAddress } from "./AddressContext";

/* ── Config ─────────────────────────────────────────────────────── */

const XP_MAP: Record<string, number> = {
  "1": 100,
  "2": 250,
};

/* ── Types ──────────────────────────────────────────────────────── */

interface ChallengeProgress {
  name: string;
  complete: boolean;
}

interface ProgressContextType {
  challenges: Record<string, ChallengeProgress>;
  totalXP: number;
  completedCount: number;
  loading: boolean;
  refresh: () => void;
}

const DEFAULT_CHALLENGES: Record<string, ChallengeProgress> = {
  "1": { name: "Soulbound Badge", complete: false },
  "2": { name: "Simple Swap", complete: false },
};

/* ── Context ────────────────────────────────────────────────────── */

const ProgressContext = createContext<ProgressContextType>({
  challenges: DEFAULT_CHALLENGES,
  totalXP: 0,
  completedCount: 0,
  loading: false,
  refresh: () => {},
});

export function useProgress() {
  return useContext(ProgressContext);
}

/* ── Provider ───────────────────────────────────────────────────── */

export function ProgressProvider({ children }: { children: ReactNode }) {
  const { address, mnemonic } = useAddress();
  const [challenges, setChallenges] =
    useState<Record<string, ChallengeProgress>>(DEFAULT_CHALLENGES);
  const [loading, setLoading] = useState(false);

  const fetchProgress = useCallback(async () => {
    if (!address || !mnemonic) {
      setChallenges(DEFAULT_CHALLENGES);
      return;
    }

    setLoading(true);
    try {
      // POST mnemonic to server-side API — the SDK must use the user's
      // own wallet to read their actor state (MOI state actor model)
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mnemonic }),
      });
      const data = await res.json();

      const updated: Record<string, ChallengeProgress> = {};
      for (const [id, info] of Object.entries(
        data.challenges as Record<string, { name: string; complete: boolean }>
      )) {
        updated[id] = { name: info.name, complete: info.complete };
      }
      setChallenges(updated);
    } catch {
      setChallenges(DEFAULT_CHALLENGES);
    } finally {
      setLoading(false);
    }
  }, [address, mnemonic]);

  useEffect(() => {
    fetchProgress();
  }, [fetchProgress]);

  const completedCount = Object.values(challenges).filter(
    (c) => c.complete
  ).length;

  const totalXP = Object.entries(challenges)
    .filter(([, c]) => c.complete)
    .reduce((sum, [id]) => sum + (XP_MAP[id] ?? 0), 0);

  return (
    <ProgressContext.Provider
      value={{
        challenges,
        totalXP,
        completedCount,
        loading,
        refresh: fetchProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}
