"use client";

import Checkpoint from "@/components/Checkpoint";
import CodeBlock from "@/components/CodeBlock";
import Callout from "@/components/Callout";
import CelebrationBanner from "@/components/CelebrationBanner";
import ProgressBar from "@/components/ProgressBar";
import SidebarTOC from "@/components/SidebarTOC";
import { useProgress } from "@/context/ProgressContext";
import Link from "next/link";

/* ── Sidebar TOC items ──────────────────────────────────────────── */
const tocItems = [
  { id: "cp-0", number: 0, title: "Read the Contract" },
  { id: "cp-1", number: 1, title: "Deploy Assets + Contract" },
  { id: "cp-2", number: 2, title: "getSwapBalances()" },
  { id: "cp-3", number: 3, title: "Implement transfer()" },
  { id: "cp-4", number: 4, title: "Implement executeSwap()" },
  { id: "cp-5", number: 5, title: "Final Verification" },
];

const swapContract = `coco SimpleSwap

state logic:
    rate U64
    owner Identifier
    asset_a Identifier
    asset_b Identifier
    total_swaps U64

endpoint deploy Init(initial_rate U64, token_a Identifier, token_b Identifier):
    mutate initial_rate -> SimpleSwap.Logic.rate
    mutate Sender -> SimpleSwap.Logic.owner

endpoint dynamic SwapAtoB(amount_in U256) -> (amount_out U256):
    observe current_rate <- SimpleSwap.Logic.rate
    memory calc_out U256 = amount_in * U256(current_rate)
    yield amount_out calc_out

endpoint dynamic SwapBtoA(amount_in U256) -> (amount_out U256):
    observe current_rate <- SimpleSwap.Logic.rate
    memory calc_out U256 = amount_in / U256(current_rate)
    yield amount_out calc_out`;

/* ── Inline code helper ─────────────────────────────────────────── */
function Code({
  children,
  color = "purple",
}: {
  children: React.ReactNode;
  color?: "purple" | "green";
}) {
  const cls =
    color === "green"
      ? "text-moi-green bg-moi-green/10"
      : "text-moi-purple bg-moi-purple/10";
  return (
    <code className={`${cls} px-1.5 py-0.5 rounded text-xs font-mono`}>
      {children}
    </code>
  );
}

export default function SwapChallenge() {
  const { challenges } = useProgress();
  const isComplete = challenges["2"]?.complete ?? false;

  return (
    <>
      <SidebarTOC items={tocItems} challengeTitle="Simple Swap" />

      <div className="mx-auto max-w-4xl px-6 py-16 animate-fade-in-up">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-zinc-500 mb-8 font-mono">
          <Link
            href="/challenges"
            className="hover:text-moi-green transition-colors"
          >
            Challenges
          </Link>
          <span>/</span>
          <span className="text-zinc-400">Simple Swap</span>
        </div>

        {/* Celebration Banner — only shown when complete */}
        {isComplete && (
          <CelebrationBanner
            challengeNumber={2}
            challengeTitle="Simple Swap"
            xp={250}
          />
        )}

        {/* Header */}
        <div className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-moi-purple/10 text-moi-purple">
              DeFi
            </span>
            <span className="text-xs font-mono px-2 py-0.5 rounded border border-moi-purple/30 text-moi-purple bg-moi-purple/5">
              Intermediate
            </span>
            <span className="text-xs text-zinc-500 font-mono">2-4 hours</span>
            <span className="text-xs font-mono text-moi-green/60">
              +250 XP
            </span>
            <span className="text-xs font-mono text-zinc-600">
              6 Checkpoints
            </span>
          </div>
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-white mb-2">
            Challenge 02 — Simple Swap
          </h1>
          <p className="font-heading text-lg text-zinc-400">
            Build a learning DEX on MOI
          </p>
        </div>

        {/* Progress */}
        <div className="mb-10">
          <ProgressBar
            current={isComplete ? 6 : 0}
            total={6}
            label="Challenge Progress"
          />
        </div>

        {/* Description */}
        <div className="space-y-4 text-zinc-300 text-[15px] leading-relaxed mb-10">
          <p>
            A learning DEX on MOI. The contract records swaps and calculates
            output amounts. You&apos;ll write the JS that handles actual token
            transfers between the user and the liquidity pool.
          </p>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-2 mb-10">
          {["MAS0AssetLogic", "LogicFactory", "getLogicDriver"].map((skill) => (
            <span
              key={skill}
              className="text-xs font-mono px-3 py-1 rounded-lg bg-moi-dark border border-moi-border text-zinc-400"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Get the Code */}
        <div className="rounded-xl border border-moi-border bg-moi-card p-6 mb-10">
          <h2 className="font-heading text-lg font-bold text-white mb-3 flex items-center gap-2">
            <span className="text-moi-green">⬡</span> Get the Code
          </h2>
          <CodeBlock
            code={`git clone https://github.com/aspect-build/moisprint\ncd moisprint\nnpm install\nnpm run dev`}
            language="shell"
          />
        </div>

        {/* Checkpoints */}
        <div className="space-y-4">
          {/* Checkpoint 0 */}
          <Checkpoint id="cp-0" number={0} title="Read the Contract" defaultOpen>
            <p>
              Read through the <Code>SimpleSwap.coco</Code> contract source:
            </p>
            <CodeBlock
              code={swapContract}
              language="coco"
              filename="SimpleSwap.coco"
            />
            <Callout type="architecture" title="Architecture">
              The contract does math and stats. JS handles native asset transfers.
              This separation is a core MOI pattern — logic lives on-chain, asset
              movement is orchestrated by the client.
            </Callout>
            <p>Key things to notice:</p>
            <ul className="list-disc list-inside space-y-1 text-zinc-400">
              <li>
                <Code>rate</Code> determines the exchange ratio between token A
                and token B
              </li>
              <li>
                <Code>SwapAtoB</Code> multiplies by rate,{" "}
                <Code>SwapBtoA</Code> divides
              </li>
              <li>
                <Code>total_swaps</Code> tracks usage — but the actual token
                movement happens in your JS code
              </li>
            </ul>
          </Checkpoint>

          {/* Checkpoint 1 */}
          <Checkpoint
            id="cp-1"
            number={1}
            title="Deploy — Create Assets + Contract"
          >
            <p>
              Open <Code color="green">Swap/deploy.js</Code> and fill in the
              TODOs:
            </p>
            <ul className="list-disc list-inside space-y-2 text-zinc-400">
              <li>
                Create <Code>moiBTC</Code> with supply:{" "}
                <strong className="text-white">1,000</strong>
              </li>
              <li>
                Create <Code>moiUSD</Code> with supply:{" "}
                <strong className="text-white">100,000,000</strong>
              </li>
              <li>
                Deploy <Code>SimpleSwap</Code> with rate ={" "}
                <strong className="text-white">50000</strong>
              </li>
            </ul>
            <CodeBlock
              code="cd Swap && NODE_TLS_REJECT_UNAUTHORIZED=0 node deploy.js"
              language="shell"
            />
            <p>
              Paste all IDs into <Code>SWAP_CONFIG</Code> in{" "}
              <Code color="green">src/lib/logic.js</Code>
            </p>
          </Checkpoint>

          {/* Checkpoint 2 */}
          <Checkpoint
            id="cp-2"
            number={2}
            title="Implement getSwapBalances() & getPoolBalances()"
          >
            <p>
              Open <Code color="green">src/lib/logic.js</Code> and implement
              both balance functions:
            </p>
            <ul className="list-disc list-inside space-y-2 text-zinc-400">
              <li>
                <Code>getSwapBalances()</Code> — use{" "}
                <Code>getAccountAssets()</Code> to get the user&apos;s token
                balances
              </li>
              <li>
                <Code>getPoolBalances()</Code> — use{" "}
                <Code>provider.getTDU()</Code> to query the pool&apos;s holdings
              </li>
            </ul>
            <p>
              Click{" "}
              <span className="text-moi-green font-semibold">
                &quot;Verify&quot;
              </span>{" "}
              to check both implementations.
            </p>
          </Checkpoint>

          {/* Checkpoint 3 */}
          <Checkpoint id="cp-3" number={3} title="Implement transfer()">
            <p>
              Find the <Code>transfer()</Code> stub and implement it using:
            </p>
            <ul className="list-disc list-inside space-y-1 text-zinc-400">
              <li>
                <Code>MAS0AssetLogic</Code> to construct the transfer
                interaction
              </li>
              <li>Sign and send the transaction</li>
            </ul>
            <p>
              This is the core building block — both user→pool and pool→user
              transfers use this function.
            </p>
          </Checkpoint>

          {/* Checkpoint 4 */}
          <Checkpoint id="cp-4" number={4} title="Implement executeSwap()">
            <p>
              The swap is a{" "}
              <strong className="text-white">3-step flow</strong>:
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-moi-green/10 text-moi-green text-xs font-mono shrink-0">
                  1
                </span>
                <p className="text-zinc-400">
                  <strong className="text-white">
                    User sends tokens to pool
                  </strong>{" "}
                  — transfer the input tokens from the user to the pool address
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-moi-green/10 text-moi-green text-xs font-mono shrink-0">
                  2
                </span>
                <p className="text-zinc-400">
                  <strong className="text-white">
                    Record swap on contract
                  </strong>{" "}
                  — call the appropriate swap endpoint to calculate the output
                  amount
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-moi-green/10 text-moi-green text-xs font-mono shrink-0">
                  3
                </span>
                <p className="text-zinc-400">
                  <strong className="text-white">
                    Pool sends tokens to user
                  </strong>{" "}
                  — use <Code>getPoolOwnerWallet()</Code> to sign the outbound
                  transfer
                </p>
              </div>
            </div>
            <Callout type="insight" title="Why 3 steps?">
              MOI separates asset movement from logic execution. The contract
              calculates; your JS moves tokens. This is different from Ethereum
              where the contract does everything.
            </Callout>
          </Checkpoint>

          {/* Checkpoint 5 */}
          <Checkpoint id="cp-5" number={5} title="Run the Test Suite">
            <p>Run the full test suite to verify everything:</p>
            <CodeBlock
              code="cd Swap && NODE_TLS_REJECT_UNAUTHORIZED=0 node test.js"
              language="shell"
            />
            <p>All green = challenge complete! 🎉</p>
            <Callout type="success" title="What You Learned">
              You built a working DEX on MOI! You learned how MOI separates
              logic (on-chain computation) from asset movement (client-side
              transfers). This 3-step swap pattern — send → compute → receive —
              is the foundation of all DeFi on MOI.
            </Callout>
          </Checkpoint>
        </div>

        {/* Previous Challenge */}
        <div className="mt-12 rounded-xl border border-moi-border bg-moi-card overflow-hidden">
          <div className="p-6">
            <p className="text-xs text-zinc-500 font-mono mb-1">
              Previous Challenge
            </p>
            <h3 className="font-heading text-lg font-bold text-white mb-2">
              Challenge 01 — Soulbound Badge
            </h3>
            <p className="text-sm text-zinc-400">
              Deploy a non-transferable token on MOI — learn how{" "}
              <Code>coco asset</Code> contracts work and how to override the
              Transfer endpoint.
            </p>
          </div>
          <Link
            href="/challenges/soulbound"
            className="flex items-center justify-center gap-2 py-4 bg-moi-dark border-t border-moi-border text-sm font-heading font-semibold text-moi-green hover:bg-moi-green/5 transition-colors"
          >
            ← Review Challenge 1
          </Link>
        </div>
      </div>
    </>
  );
}
