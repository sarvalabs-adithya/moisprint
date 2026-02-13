"use client";

import { useState } from "react";

interface CollapsibleHintProps {
  title: string;
  children: React.ReactNode;
}

export default function CollapsibleHint({
  title,
  children,
}: CollapsibleHintProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-lg border border-moi-border/60 overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-2 px-4 py-2.5 text-left bg-moi-dark/50 hover:bg-moi-dark transition-colors"
      >
        <svg
          className={`w-3.5 h-3.5 text-moi-purple transition-transform duration-200 shrink-0 ${open ? "rotate-90" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
        <span className="text-xs font-heading font-medium text-moi-purple">
          {title}
        </span>
      </button>
      {open && (
        <div className="px-4 py-3 border-t border-moi-border/40 bg-moi-dark/30">
          <div className="text-sm text-zinc-300 space-y-3">{children}</div>
        </div>
      )}
    </div>
  );
}
