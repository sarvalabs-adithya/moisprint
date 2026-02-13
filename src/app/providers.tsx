"use client";

import { AddressProvider } from "@/context/AddressContext";
import { ProgressProvider } from "@/context/ProgressContext";
import type { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AddressProvider>
      <ProgressProvider>{children}</ProgressProvider>
    </AddressProvider>
  );
}
