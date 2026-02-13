"use client";

import Link from "next/link";
import StatCounter from "@/components/StatCounter";
import { useProgress } from "@/context/ProgressContext";
import { useAddress } from "@/context/AddressContext";

const features = [
  {
    icon: "🛠",
    title: "Learn by Doing",
    description:
      "No videos, no slides. You write real smart contract code in COCO and deploy it to MOI's devnet.",
  },
  {
    icon: "✓",
    title: "Checkpoint Verified",
    description:
      "Each challenge has verify buttons that test your code on-chain. Green means you nailed it.",
  },
  {
    icon: "🚀",
    title: "Ship to Devnet",
    description:
      "Deploy real assets, real logic, and real interactions to MOI's live devnet. It's not a simulation.",
  },
];

export default function Home() {
  const { completedCount, totalXP } = useProgress();
  const { address } = useAddress();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 pt-24 pb-20 overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-moi-green/5 blur-[120px] animate-glow-pulse pointer-events-none" />
        <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] rounded-full bg-moi-purple/5 blur-[100px] animate-glow-pulse pointer-events-none" />

        {/* Logo */}
        <div className="relative mb-8">
          <span className="text-7xl md:text-8xl text-moi-green font-bold select-none">
            ◇
          </span>
        </div>

        {/* Title */}
        <h1 className="relative font-heading text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
          MOI{" "}
          <span className="bg-gradient-to-r from-moi-green to-moi-purple bg-clip-text text-transparent">
            Sprint
          </span>
        </h1>

        {/* Tagline */}
        <p className="relative font-heading text-lg md:text-xl text-zinc-400 max-w-xl mb-10 leading-relaxed">
          Learn MOI by building. Complete challenges. Ship code.
        </p>

        {/* CTA */}
        <Link
          href="/challenges"
          className="relative group inline-flex items-center gap-2 bg-moi-green text-moi-dark font-heading font-bold text-base px-8 py-4 rounded-xl hover:bg-moi-green/90 transition-all hover:shadow-[0_0_30px_rgba(0,232,157,0.3)] active:scale-[0.98]"
        >
          Start Sprinting
          <svg
            className="w-4 h-4 transition-transform group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
        </Link>
      </section>

      {/* Stats Section */}
      <section className="mx-auto max-w-3xl px-6 pb-20">
        <div className="grid grid-cols-3 gap-8 py-10 border-y border-moi-border">
          {address ? (
            <>
              <StatCounter value={completedCount} label="Completed" />
              <StatCounter value={totalXP} label="XP Earned" />
              <StatCounter value="MOI" label="Built on" animate={false} />
            </>
          ) : (
            <>
              <StatCounter value={2} label="Challenges" />
              <StatCounter value={11} label="Checkpoints" />
              <StatCounter value="MOI" label="Built on" animate={false} />
            </>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="mx-auto max-w-6xl px-6 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 stagger-children">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative rounded-2xl border border-moi-border bg-moi-card p-8 hover:border-moi-green/30 transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,232,157,0.06)]"
            >
              <div className="text-3xl mb-4">{feature.icon}</div>
              <h3 className="font-heading text-lg font-bold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-24 text-center">
        <div className="rounded-2xl border border-moi-border bg-moi-card p-12">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to build on MOI?
          </h2>
          <p className="text-zinc-400 mb-8 max-w-md mx-auto">
            Pick a challenge, clone the repo, and start shipping. No setup
            wizards, no accounts needed.
          </p>
          <Link
            href="/challenges"
            className="inline-flex items-center gap-2 border border-moi-green text-moi-green font-heading font-bold text-sm px-6 py-3 rounded-xl hover:bg-moi-green/10 transition-all"
          >
            Browse Challenges →
          </Link>
        </div>
      </section>
    </div>
  );
}
