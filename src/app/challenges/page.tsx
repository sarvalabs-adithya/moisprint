"use client";

import Link from "next/link";
import ProgressBar from "@/components/ProgressBar";
import CircleProgress from "@/components/CircleProgress";
import { useProgress } from "@/context/ProgressContext";
import { useAddress } from "@/context/AddressContext";

interface ChallengeData {
  id: string;
  apiId: string; // maps to progress API key ("1", "2", etc.)
  number: string;
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  time: string;
  xp: number;
  skills: string[];
  tag: string;
  tagColor: string;
  href: string;
  locked?: boolean;
}

const challengeData: ChallengeData[] = [
  {
    id: "soulbound",
    apiId: "1",
    number: "01",
    title: "Soulbound Badge",
    description:
      "Deploy a soulbound token that can be minted but never transferred. Prove identity without tradeability.",
    difficulty: "Beginner",
    time: "1-2 hours",
    xp: 100,
    skills: ["AssetFactory", "getAssetDriver", "RoutineOption"],
    tag: "Asset",
    tagColor: "moi-green",
    href: "/challenges/soulbound",
  },
  {
    id: "swap",
    apiId: "2",
    number: "02",
    title: "Simple Swap",
    description:
      "Build a learning DEX on MOI. Write JS that handles token transfers between users and a liquidity pool.",
    difficulty: "Intermediate",
    time: "2-4 hours",
    xp: 250,
    skills: ["MAS0AssetLogic", "LogicFactory", "getLogicDriver"],
    tag: "DeFi",
    tagColor: "moi-purple",
    href: "/challenges/swap",
  },
  {
    id: "nft-marketplace",
    apiId: "3",
    number: "03",
    title: "NFT Marketplace",
    description:
      "Build a full NFT marketplace with listings, purchases, and royalties on MOI.",
    difficulty: "Advanced",
    time: "4-6 hours",
    xp: 400,
    skills: ["Coming Soon"],
    tag: "NFT",
    tagColor: "moi-green",
    href: "#",
    locked: true,
  },
];

function DifficultyBadge({ difficulty }: { difficulty: string }) {
  const colors: Record<string, string> = {
    Beginner: "text-moi-green border-moi-green/30 bg-moi-green/5",
    Intermediate: "text-moi-purple border-moi-purple/30 bg-moi-purple/5",
    Advanced: "text-orange-400 border-orange-400/30 bg-orange-400/5",
  };
  return (
    <span
      className={`text-xs font-mono px-2 py-0.5 rounded border ${colors[difficulty] || ""}`}
    >
      {difficulty}
    </span>
  );
}

function ChallengeCard({
  challenge,
  isComplete,
}: {
  challenge: ChallengeData;
  isComplete: boolean;
}) {
  const isLocked = challenge.locked;

  const borderClass = isLocked
    ? "border-moi-border/50 opacity-50 cursor-not-allowed"
    : isComplete
      ? "border-moi-green/40 shadow-[0_0_20px_rgba(0,232,157,0.06)] cursor-pointer hover:shadow-[0_0_30px_rgba(0,232,157,0.1)]"
      : "border-moi-border hover:border-moi-green/30 hover:shadow-[0_0_40px_rgba(0,232,157,0.06)] cursor-pointer";

  const card = (
    <div
      className={`group relative rounded-2xl border bg-moi-card p-6 transition-all duration-300 ${borderClass}`}
    >
      {/* Top row */}
      <div className="flex items-start justify-between mb-5">
        <span
          className={`font-heading text-3xl font-bold ${
            isLocked
              ? "text-zinc-800"
              : isComplete
                ? "text-moi-green"
                : "text-zinc-700"
          }`}
        >
          {challenge.number}
        </span>
        <div className="flex items-center gap-2">
          {isLocked ? (
            <span className="text-xs text-zinc-600 font-mono flex items-center gap-1">
              <svg
                className="w-3 h-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
              Locked
            </span>
          ) : isComplete ? (
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-moi-green/15">
              <svg
                className="w-5 h-5 text-moi-green"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          ) : (
            <CircleProgress percentage={0} />
          )}
        </div>
      </div>

      {/* Tag */}
      <div className="flex items-center gap-2 mb-3">
        <span
          className={`text-xs font-mono px-2 py-0.5 rounded ${
            challenge.tagColor === "moi-purple"
              ? "bg-moi-purple/10 text-moi-purple"
              : "bg-moi-green/10 text-moi-green"
          }`}
        >
          {challenge.tag}
        </span>
        <DifficultyBadge difficulty={challenge.difficulty} />
      </div>

      {/* Title */}
      <h3
        className={`font-heading text-xl font-bold mb-2 ${
          isLocked
            ? "text-zinc-600"
            : isComplete
              ? "text-moi-green"
              : "text-white"
        }`}
      >
        {challenge.title}
      </h3>

      {/* Description */}
      <p
        className={`text-sm leading-relaxed mb-5 ${isLocked ? "text-zinc-700" : "text-zinc-400"}`}
      >
        {challenge.description}
      </p>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {challenge.skills.map((skill) => (
          <span
            key={skill}
            className={`text-[11px] font-mono px-2 py-0.5 rounded ${
              isLocked
                ? "bg-zinc-900 text-zinc-700"
                : "bg-moi-dark text-zinc-500 border border-moi-border"
            }`}
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-moi-border">
        <div className="flex items-center gap-3">
          <span className="text-xs text-zinc-500 font-mono">
            {challenge.time}
          </span>
          <span className="text-xs font-mono text-moi-green/60">
            +{challenge.xp} XP
          </span>
        </div>
        {!isLocked && (
          <span className="text-xs text-moi-green font-heading font-medium group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
            {isComplete ? "Review" : "Start"} →
          </span>
        )}
      </div>
    </div>
  );

  if (isLocked) return card;
  return <Link href={challenge.href}>{card}</Link>;
}

export default function ChallengesPage() {
  const { challenges: progress, totalXP, completedCount, loading } = useProgress();
  const { address } = useAddress();

  const totalUnlocked = challengeData.filter((c) => !c.locked).length;

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 animate-fade-in-up">
      {/* Header */}
      <div className="mb-6">
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
          Challenges
        </h1>
        <p className="text-zinc-400 text-lg max-w-2xl">
          Pick a challenge, clone the repo, and start building. Each challenge
          teaches you a core MOI concept through hands-on coding.
        </p>
      </div>

      {/* Your Progress */}
      <div className="rounded-xl border border-moi-border bg-moi-card p-6 mb-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="font-heading text-base font-semibold text-white mb-1">
              Your Progress
            </h2>
            {address ? (
              <p className="text-sm text-zinc-500">
                {loading ? (
                  <span className="text-zinc-600">Loading...</span>
                ) : (
                  <>
                    {completedCount} of {totalUnlocked} challenges complete ·{" "}
                    <span className="text-moi-green">{totalXP} XP</span> earned
                  </>
                )}
              </p>
            ) : (
              <p className="text-sm text-zinc-600">
                Connect your address to track progress
              </p>
            )}
          </div>
          <div className="flex items-center gap-2 bg-moi-dark rounded-lg px-4 py-2 border border-moi-border">
            <span className="text-moi-green font-mono font-bold text-lg">
              {totalXP}
            </span>
            <span className="text-xs text-zinc-500 font-heading">XP</span>
          </div>
        </div>
        <ProgressBar
          current={completedCount}
          total={totalUnlocked}
          showFraction={false}
          size="sm"
        />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
        {challengeData.map((ch) => (
          <ChallengeCard
            key={ch.id}
            challenge={ch}
            isComplete={progress[ch.apiId]?.complete ?? false}
          />
        ))}
      </div>
    </div>
  );
}
