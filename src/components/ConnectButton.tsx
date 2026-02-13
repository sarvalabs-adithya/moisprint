"use client";

import { useState } from "react";
import { useAddress } from "@/context/AddressContext";
import { deriveAddress } from "@/lib/derive-address";

export default function ConnectButton() {
  const { address, connect, disconnect } = useAddress();
  const [showInput, setShowInput] = useState(false);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (address) {
    // MOI identifiers have zero-padded prefix/suffix (0x00000000...00000000)
    // Show the meaningful middle portion instead
    const hex = address.replace(/^0x0*/, "").replace(/0*$/, "");
    const short = `0x..${hex.slice(0, 4)}...${hex.slice(-4)}..`;
    return (
      <div className="relative group">
        <button className="flex items-center gap-1.5 text-xs font-mono bg-moi-green/10 text-moi-green border border-moi-green/20 rounded-lg px-3 py-1.5 hover:bg-moi-green/15 transition-colors">
          <span className="w-1.5 h-1.5 rounded-full bg-moi-green" />
          {short}
        </button>
        <button
          onClick={disconnect}
          className="absolute top-full right-0 mt-1 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-mono text-zinc-500 hover:text-red-400 bg-moi-card border border-moi-border rounded px-2 py-1 whitespace-nowrap z-10"
        >
          Disconnect
        </button>
      </div>
    );
  }

  if (showInput) {
    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = input.trim();
      if (!trimmed) return;

      setError("");
      setLoading(true);

      try {
        // Check if it looks like a mnemonic (multiple words)
        const words = trimmed.split(/\s+/);
        if (words.length >= 12) {
          const addr = await deriveAddress(trimmed);
          connect(trimmed, addr);
          setShowInput(false);
          setInput("");
        } else {
          setError("Enter your 12-word mnemonic");
        }
      } catch {
        setError("Invalid mnemonic");
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="flex flex-col items-end gap-1">
        <form onSubmit={handleSubmit} className="flex items-center gap-1.5">
          <input
            type="password"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setError("");
            }}
            placeholder="12-word mnemonic..."
            autoFocus
            disabled={loading}
            className="w-48 text-xs font-mono bg-moi-dark border border-moi-border rounded-lg px-2.5 py-1.5 text-zinc-300 placeholder:text-zinc-600 focus:outline-none focus:border-moi-green/40 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={loading}
            className="text-xs font-mono bg-moi-green/10 text-moi-green border border-moi-green/20 rounded-lg px-2.5 py-1.5 hover:bg-moi-green/15 transition-colors disabled:opacity-50"
          >
            {loading ? "..." : "Go"}
          </button>
          <button
            type="button"
            onClick={() => {
              setShowInput(false);
              setInput("");
              setError("");
            }}
            className="text-xs text-zinc-600 hover:text-zinc-400"
          >
            ✕
          </button>
        </form>
        {error && (
          <span className="text-[10px] font-mono text-red-400">{error}</span>
        )}
      </div>
    );
  }

  return (
    <button
      onClick={() => setShowInput(true)}
      className="text-xs font-mono text-zinc-400 border border-moi-border rounded-lg px-3 py-1.5 hover:border-moi-green/30 hover:text-moi-green transition-colors"
    >
      Connect
    </button>
  );
}
