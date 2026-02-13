"use client";

import { useEffect, useState } from "react";

interface TOCItem {
  id: string;
  number: number;
  title: string;
  complete?: boolean;
}

interface SidebarTOCProps {
  items: TOCItem[];
  challengeTitle: string;
}

export default function SidebarTOC({ items, challengeTitle }: SidebarTOCProps) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0.1 }
    );

    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="hidden xl:block fixed top-24 right-[max(1rem,calc((100vw-56rem)/2-16rem))] w-56">
      <div className="rounded-xl border border-moi-border bg-moi-card/80 backdrop-blur-sm p-4">
        <p className="text-xs font-heading font-semibold text-zinc-500 uppercase tracking-wider mb-3">
          {challengeTitle}
        </p>
        <nav className="space-y-1">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`w-full text-left flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs transition-all ${
                activeId === item.id
                  ? "bg-moi-green/10 text-moi-green"
                  : item.complete
                    ? "text-moi-green/60 hover:bg-moi-green/5"
                    : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5"
              }`}
            >
              {item.complete ? (
                <svg
                  className="w-3.5 h-3.5 shrink-0 text-moi-green"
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
              ) : (
                <span
                  className={`font-mono text-[10px] w-3.5 text-center shrink-0 ${
                    activeId === item.id ? "text-moi-green" : "text-zinc-600"
                  }`}
                >
                  {item.number}
                </span>
              )}
              <span className="truncate font-heading">{item.title}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
