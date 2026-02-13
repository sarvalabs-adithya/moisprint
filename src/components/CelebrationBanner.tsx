"use client";

import { useEffect, useState } from "react";

interface CelebrationBannerProps {
  challengeNumber: number;
  challengeTitle: string;
  xp: number;
}

function ConfettiDot({ delay, left }: { delay: number; left: number }) {
  const colors = ["#00e89d", "#7c5cfc", "#00e89d", "#7c5cfc", "#fff"];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const size = 3 + Math.random() * 4;

  return (
    <span
      className="absolute rounded-full pointer-events-none"
      style={{
        left: `${left}%`,
        top: "-4px",
        width: size,
        height: size,
        backgroundColor: color,
        opacity: 0,
        animation: `confetti-fall 1.8s ease-out ${delay}s forwards`,
      }}
    />
  );
}

export default function CelebrationBanner({
  challengeNumber,
  challengeTitle,
  xp,
}: CelebrationBannerProps) {
  const [dots, setDots] = useState<{ delay: number; left: number }[]>([]);

  useEffect(() => {
    const newDots = Array.from({ length: 30 }, () => ({
      delay: Math.random() * 1.5,
      left: Math.random() * 100,
    }));
    setDots(newDots);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-moi-green/20 via-moi-purple/20 to-moi-green/20 border border-moi-green/30 p-6 mb-10">
      {/* Confetti dots */}
      {dots.map((dot, i) => (
        <ConfettiDot key={i} delay={dot.delay} left={dot.left} />
      ))}

      <div className="relative flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-moi-green/20">
            <svg
              className="w-6 h-6 text-moi-green"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div>
            <p className="font-heading font-bold text-white text-lg">
              Challenge {challengeNumber} Complete!
            </p>
            <p className="text-sm text-zinc-400">{challengeTitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-moi-dark/50 rounded-lg px-4 py-2 border border-moi-green/20">
          <span className="text-moi-green font-mono font-bold text-lg">
            +{xp}
          </span>
          <span className="text-xs text-zinc-400 font-heading">XP</span>
        </div>
      </div>
    </div>
  );
}
