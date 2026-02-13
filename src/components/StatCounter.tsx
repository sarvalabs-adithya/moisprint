"use client";

import { useEffect, useState, useRef } from "react";

interface StatCounterProps {
  value: number | string;
  label: string;
  suffix?: string;
  animate?: boolean;
}

function useInView(ref: React.RefObject<HTMLDivElement | null>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
}

export default function StatCounter({
  value,
  label,
  suffix,
  animate = true,
}: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [displayed, setDisplayed] = useState(animate ? 0 : value);
  const isNumber = typeof value === "number";

  useEffect(() => {
    if (!animate || !isNumber || !inView) return;
    const target = value as number;
    const duration = 1200;
    const steps = 30;
    const stepTime = duration / steps;
    let current = 0;
    const increment = target / steps;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setDisplayed(target);
        clearInterval(timer);
      } else {
        setDisplayed(Math.floor(current));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [animate, isNumber, value, inView]);

  return (
    <div
      ref={ref}
      className={`text-center transition-all duration-500 ${inView ? "animate-count-up" : "opacity-0"}`}
    >
      <div className="font-heading text-4xl md:text-5xl font-bold text-white mb-1">
        {isNumber ? displayed : value}
        {suffix && (
          <span className="text-moi-green text-2xl ml-1">{suffix}</span>
        )}
      </div>
      <div className="text-sm text-zinc-500 font-heading">{label}</div>
    </div>
  );
}
