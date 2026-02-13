"use client";

import { useState } from "react";

interface CheckpointProps {
  number: number;
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  complete?: boolean;
  id?: string;
}

export default function Checkpoint({
  number,
  title,
  children,
  defaultOpen = false,
  complete = false,
  id,
}: CheckpointProps) {
  const [open, setOpen] = useState(defaultOpen || complete);

  return (
    <div
      id={id}
      className={`rounded-xl border transition-all duration-300 scroll-mt-24 ${
        complete
          ? "border-moi-green/40 bg-moi-card shadow-[inset_3px_0_0_0_#00e89d,0_0_20px_rgba(0,232,157,0.06)]"
          : open
            ? "border-moi-green/30 bg-moi-card shadow-[0_0_20px_rgba(0,232,157,0.04)]"
            : "border-moi-border bg-moi-card/50 hover:border-moi-border/80"
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-4 p-5 text-left"
      >
        {complete ? (
          <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-moi-green/15 shrink-0">
            <svg
              className="w-4 h-4 text-moi-green animate-check-draw"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={3}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </span>
        ) : (
          <span
            className={`flex items-center justify-center w-8 h-8 rounded-lg text-sm font-mono font-bold shrink-0 transition-colors ${
              open
                ? "bg-moi-green/10 text-moi-green"
                : "bg-moi-dark text-zinc-500 border border-moi-border"
            }`}
          >
            {number}
          </span>
        )}
        <span
          className={`font-heading text-base font-semibold flex-1 ${
            complete ? "text-moi-green" : "text-white"
          }`}
        >
          {title}
        </span>
        {complete && (
          <span className="text-xs font-mono text-moi-green/60 mr-2">
            Complete
          </span>
        )}
        <svg
          className={`w-5 h-5 text-zinc-500 transition-transform duration-200 shrink-0 ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
      {open && (
        <div className="px-5 pb-5 pt-0">
          <div className="pl-12 space-y-4 text-sm text-zinc-300 leading-relaxed">
            {children}
          </div>
        </div>
      )}
    </div>
  );
}
