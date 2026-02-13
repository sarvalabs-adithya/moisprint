"use client";

import { useState } from "react";

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
}

export default function CodeBlock({
  code,
  language = "shell",
  filename,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-lg border border-moi-border overflow-hidden">
      {filename && (
        <div className="flex items-center justify-between px-4 py-2 bg-moi-dark border-b border-moi-border">
          <span className="text-xs font-mono text-zinc-500">{filename}</span>
        </div>
      )}
      <div className="relative group">
        <pre
          className={`p-4 overflow-x-auto text-sm font-mono leading-relaxed bg-[#08080f] ${
            language === "shell" ? "text-moi-green" : "text-zinc-300"
          }`}
        >
          <code>{code}</code>
        </pre>
        <button
          onClick={handleCopy}
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity px-2 py-1 rounded text-xs font-mono bg-moi-border text-zinc-400 hover:text-white"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
    </div>
  );
}
