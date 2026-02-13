"use client";

import Checkpoint from "@/components/Checkpoint";
import CodeBlock from "@/components/CodeBlock";
import Callout from "@/components/Callout";
import CelebrationBanner from "@/components/CelebrationBanner";
import ProgressBar from "@/components/ProgressBar";
import SidebarTOC from "@/components/SidebarTOC";
import CollapsibleHint from "@/components/CollapsibleHint";
import { useProgress } from "@/context/ProgressContext";
import Link from "next/link";

/* ── Sidebar TOC items ──────────────────────────────────────────── */
const tocItems = [
  { id: "cp-0", number: 0, title: "Understand the Contract" },
  { id: "cp-1", number: 1, title: "Deploy the Asset" },
  { id: "cp-2", number: 2, title: "getBadgeBalance()" },
  { id: "cp-3", number: 3, title: "issueBadge()" },
  { id: "cp-4", number: 4, title: "Try Transfer (fail!)" },
  { id: "cp-5", number: 5, title: "Final Verification" },
];

/* ── Contract code sections ─────────────────────────────────────── */
const codeDeclaration = `coco asset SoulboundBadge`;

const codeState = `state logic:
    admin Identifier`;

const codeInit = `endpoint deploy Init():
    mutate Sender -> SoulboundBadge.Logic.admin`;

const codeIssueBadge = `endpoint dynamic IssueBadge(recipient Identifier):
    memory admin Identifier
    observe admin <- SoulboundBadge.Logic.admin
    if Sender != admin:
        throw "Only Admin can issue badges!"
    asset.Mint(token_id: 0, beneficiary: recipient, amount: U256(1))`;

const codeTransfer = `endpoint Transfer(beneficiary Identifier, amount U256):
    throw "This asset is Soulbound and cannot be transferred!"`;

const fullContract = `coco asset SoulboundBadge

state logic:
    admin Identifier

endpoint deploy Init():
    mutate Sender -> SoulboundBadge.Logic.admin

endpoint dynamic IssueBadge(recipient Identifier):
    memory admin Identifier
    observe admin <- SoulboundBadge.Logic.admin
    if Sender != admin:
        throw "Only Admin can issue badges!"
    asset.Mint(token_id: 0, beneficiary: recipient, amount: U256(1))

endpoint Transfer(beneficiary Identifier, amount U256):
    throw "This asset is Soulbound and cannot be transferred!"`;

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

/* ── Page ────────────────────────────────────────────────────────── */
export default function SoulboundChallenge() {
  const { challenges } = useProgress();
  const isComplete = challenges["1"]?.complete ?? false;

  return (
    <>
      <SidebarTOC items={tocItems} challengeTitle="Soulbound Badge" />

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
          <span className="text-zinc-400">Soulbound Badge</span>
        </div>

        {/* Celebration Banner — only shown when complete */}
        {isComplete && (
          <CelebrationBanner
            challengeNumber={1}
            challengeTitle="Soulbound Badge"
            xp={100}
          />
        )}

        {/* Header */}
        <div className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-moi-green/10 text-moi-green">
              Asset
            </span>
            <span className="text-xs font-mono px-2 py-0.5 rounded border border-moi-green/30 text-moi-green bg-moi-green/5">
              Beginner
            </span>
            <span className="text-xs text-zinc-500 font-mono">1-2 hours</span>
            <span className="text-xs font-mono text-moi-green/60">
              +100 XP
            </span>
            <span className="text-xs font-mono text-zinc-600">
              6 Checkpoints
            </span>
          </div>
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-white mb-2">
            Challenge 01 — Soulbound Badge
          </h1>
          <p className="font-heading text-lg text-zinc-400">
            Deploy a non-transferable token on MOI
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

        {/* Description (3 paragraphs) */}
        <div className="space-y-4 text-zinc-300 text-[15px] leading-relaxed mb-10">
          <p>
            Soulbound tokens (SBTs) are tokens that are permanently bound to an
            address — they cannot be transferred, sold, or traded. Think of them
            like a diploma on the blockchain: it proves you earned something, but
            you can&apos;t hand it to someone else.
          </p>
          <p>
            This concept was popularized by Vitalik Buterin&apos;s 2022 paper{" "}
            <em className="text-zinc-200">
              &quot;Decentralized Society: Finding Web3&apos;s Soul&quot;
            </em>
            . SBTs are used for identity verification, reputation systems, proof
            of attendance, and credentials.
          </p>
          <p>
            In this challenge, you&apos;ll deploy a Soulbound Badge on MOI using
            the Coco language. You&apos;ll learn how asset contracts work, how to
            use the AssetDriver to interact with them, and — most importantly —
            you&apos;ll prove that the Transfer endpoint is locked down.
          </p>
        </div>

        {/* What you'll learn */}
        <div className="rounded-xl border border-moi-purple/20 bg-moi-purple/5 p-6 mb-6">
          <h3 className="font-heading text-base font-bold text-moi-purple mb-3 flex items-center gap-2">
            <span>📚</span> What you&apos;ll learn
          </h3>
          <ul className="space-y-2 text-sm text-zinc-300">
            <li className="flex items-start gap-2">
              <span className="text-moi-purple mt-0.5">▸</span>
              How Coco <Code>asset</Code> contracts differ from regular logic
              contracts
            </li>
            <li className="flex items-start gap-2">
              <span className="text-moi-purple mt-0.5">▸</span>
              How <Code>AssetFactory</Code> deploys assets with custom logic
            </li>
            <li className="flex items-start gap-2">
              <span className="text-moi-purple mt-0.5">▸</span>
              How <Code>getAssetDriver</Code> creates a typed driver for asset
              interaction
            </li>
            <li className="flex items-start gap-2">
              <span className="text-moi-purple mt-0.5">▸</span>
              How <Code>RoutineOption</Code> and <Code>LockType</Code> work for
              participant management
            </li>
            <li className="flex items-start gap-2">
              <span className="text-moi-purple mt-0.5">▸</span>
              Why soulbound tokens matter for Web3 identity
            </li>
          </ul>
        </div>

        {/* Prerequisites */}
        <div className="rounded-xl border border-moi-border bg-moi-card p-6 mb-6">
          <h3 className="font-heading text-base font-bold text-white mb-3 flex items-center gap-2">
            <span>⚡</span> Prerequisites
          </h3>
          <ul className="space-y-2 text-sm text-zinc-400">
            <li className="flex items-start gap-2">
              <span className="text-zinc-600 mt-0.5">●</span>
              Node.js v18+
            </li>
            <li className="flex items-start gap-2">
              <span className="text-zinc-600 mt-0.5">●</span>A MOI wallet with
              devnet KMOI
            </li>
            <li className="flex items-start gap-2">
              <span className="text-zinc-600 mt-0.5">●</span>
              Basic JavaScript / async-await knowledge
            </li>
            <li className="flex items-start gap-2">
              <span className="text-zinc-600 mt-0.5">●</span>
              Completed setup: git clone, npm install
            </li>
          </ul>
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
          <p className="text-xs text-zinc-500 mt-3">
            The app runs at{" "}
            <Code color="green">http://localhost:5173</Code>. Connect your
            wallet and navigate to Challenge 1.
          </p>
        </div>

        {/* ── CHECKPOINTS ───────────────────────────────────────────── */}
        <div className="space-y-4">
          {/* Checkpoint 0 ─ Understand the Contract */}
          <Checkpoint
            id="cp-0"
            number={0}
            title="Understand the Contract"
            defaultOpen
          >
            <p className="text-zinc-300">
              Before writing any code, let&apos;s understand what we&apos;re
              building. We&apos;ll walk through the full{" "}
              <Code>SoulboundBadge.coco</Code> contract section by section.
            </p>

            {/* Full contract first for reference */}
            <CollapsibleHint title="View full contract">
              <CodeBlock
                code={fullContract}
                language="coco"
                filename="SoulboundBadge.coco"
              />
            </CollapsibleHint>

            {/* Section 1 — Declaration */}
            <div className="space-y-2 mt-2">
              <h4 className="font-heading text-sm font-semibold text-white">
                Section 1 — Declaration
              </h4>
              <CodeBlock
                code={codeDeclaration}
                language="coco"
                filename="SoulboundBadge.coco"
              />
              <p className="text-zinc-400 text-sm">
                Notice <Code>coco asset</Code> — not just{" "}
                <Code>coco</Code>. This tells the compiler this is an{" "}
                <strong className="text-white">asset contract</strong>, which
                means it can mint, burn, and transfer tokens natively. Regular{" "}
                <Code>coco</Code> contracts (like SimpleSwap in Challenge 2)
                don&apos;t have this ability.
              </p>
            </div>

            {/* Section 2 — State */}
            <div className="space-y-2">
              <h4 className="font-heading text-sm font-semibold text-white">
                Section 2 — State
              </h4>
              <CodeBlock
                code={codeState}
                language="coco"
                filename="SoulboundBadge.coco"
              />
              <p className="text-zinc-400 text-sm">
                The contract stores one piece of state:{" "}
                <Code>admin</Code>. This is the address that
                deployed the contract. Only the admin can issue new badges.
              </p>
            </div>

            {/* Section 3 — Init */}
            <div className="space-y-2">
              <h4 className="font-heading text-sm font-semibold text-white">
                Section 3 — Init (Deploy Endpoint)
              </h4>
              <CodeBlock
                code={codeInit}
                language="coco"
                filename="SoulboundBadge.coco"
              />
              <p className="text-zinc-400 text-sm">
                The <Code>deploy</Code> keyword means this runs{" "}
                <strong className="text-white">once</strong> when the contract
                is first deployed. <Code>Sender</Code> is the
                address that deployed it — that becomes the admin.
              </p>
            </div>

            {/* Section 4 — IssueBadge */}
            <div className="space-y-2">
              <h4 className="font-heading text-sm font-semibold text-white">
                Section 4 — IssueBadge
              </h4>
              <CodeBlock
                code={codeIssueBadge}
                language="coco"
                filename="SoulboundBadge.coco"
              />
              <p className="text-zinc-400 text-sm">
                This is a <Code>dynamic</Code> endpoint — it
                modifies state. It checks the caller is admin, then calls{" "}
                <Code>asset.Mint()</Code> to create one badge for
                the recipient. The <Code>asset.*</Code> functions
                are only available in <Code>coco asset</Code>{" "}
                contracts.
              </p>
            </div>

            {/* Section 5 — The Soulbound Lock */}
            <div className="space-y-2">
              <h4 className="font-heading text-sm font-semibold text-white">
                Section 5 — The Soulbound Lock 🔒
              </h4>
              <CodeBlock
                code={codeTransfer}
                language="coco"
                filename="SoulboundBadge.coco"
              />
              <p className="text-zinc-400 text-sm">
                This is the key. Every asset contract has a built-in{" "}
                <Code>Transfer</Code> flow. By overriding the
                Transfer endpoint and immediately throwing, we make the token{" "}
                <strong className="text-white">impossible to move</strong>. Once
                minted, it stays with the recipient forever. That&apos;s what
                &quot;soulbound&quot; means.
              </p>
            </div>

            <Callout type="insight" title="Key Concept">
              In MOI, asset contracts can override the{" "}
              <code className="font-mono">Transfer</code> endpoint to implement
              custom transfer logic — or block transfers entirely. This is more
              powerful than Ethereum&apos;s ERC-721 approach where soulbound
              behavior requires external checks.
            </Callout>
          </Checkpoint>

          {/* Checkpoint 1 ─ Deploy the Soulbound Asset */}
          <Checkpoint id="cp-1" number={1} title="Deploy the Soulbound Asset">
            <p>
              Time to deploy. You&apos;ll write a deploy script that uses{" "}
              <Code>AssetFactory</Code> to create the asset on MOI
              devnet.
            </p>

            <p>
              Open{" "}
              <Code color="green">SoulBound/deploy.js</Code> in
              your editor.
            </p>

            <Callout type="architecture" title="What is AssetFactory?">
              <Code>AssetFactory</Code> is the MOI SDK&apos;s tool
              for deploying asset contracts. It combines asset creation (symbol,
              supply, manager) with contract deployment (manifest, init
              function) in one transaction.
            </Callout>

            <p>Here&apos;s the function signature:</p>
            <CodeBlock
              code={`AssetFactory.create(
  wallet,           // Signer
  symbol,           // "SBT"
  supply,           // 1000000
  managerAddress,   // Your wallet address
  enableEvents,     // true
  manifest,         // Compiled contract JSON
  "Init"            // Deploy endpoint name
)`}
              language="javascript"
              filename="AssetFactory.create() signature"
            />

            <h4 className="font-heading text-sm font-semibold text-white">
              Step by step:
            </h4>
            <ol className="list-decimal list-inside space-y-2 text-zinc-400 text-sm">
              <li>Replace the mnemonic with your real one</li>
              <li>
                Create wallet:{" "}
                <Code>{`await Wallet.fromMnemonic(MNEMONIC, "m/44'/6174'/7020'/0/0")`}</Code>
              </li>
              <li>
                Connect: <Code>wallet.connect(provider)</Code>
              </li>
              <li>
                Get address:{" "}
                <Code>wallet.getIdentifier().toHex()</Code>
              </li>
              <li>
                Create factory and call{" "}
                <Code>.send()</Code>, then{" "}
                <Code>.result()</Code>
              </li>
              <li>
                Extract <Code>asset_id</Code> from result
              </li>
              <li>console.log the asset ID</li>
            </ol>

            <p>Run the deploy script:</p>
            <CodeBlock
              code="cd SoulBound && NODE_TLS_REJECT_UNAUTHORIZED=0 node deploy.js"
              language="shell"
            />

            <p>
              Copy the Asset ID and paste it into{" "}
              <Code>SOULBOUND_CONFIG.ASSET_ID</Code> in{" "}
              <Code color="green">src/lib/logic.js</Code>. Save, and click{" "}
              <span className="text-moi-green font-semibold">
                &quot;Check Config&quot;
              </span>{" "}
              in the app.
            </p>

            <CollapsibleHint title="Troubleshooting">
              <div className="space-y-2 text-sm text-zinc-400">
                <p>
                  <strong className="text-white">
                    &quot;Insufficient fuel&quot;
                  </strong>{" "}
                  — You need KMOI on devnet. Get some from the MOI faucet.
                </p>
                <p>
                  <strong className="text-white">
                    &quot;Invalid mnemonic&quot;
                  </strong>{" "}
                  — Make sure you&apos;re using the 12-word mnemonic from your
                  MOI wallet, not a private key.
                </p>
                <p>
                  <strong className="text-white">
                    &quot;Network error&quot;
                  </strong>{" "}
                  — Check that{" "}
                  <Code>NODE_TLS_REJECT_UNAUTHORIZED=0</Code> is
                  set. The devnet uses self-signed certs.
                </p>
              </div>
            </CollapsibleHint>
          </Checkpoint>

          {/* Checkpoint 2 ─ getBadgeBalance() */}
          <Checkpoint id="cp-2" number={2} title="Implement getBadgeBalance()">
            <p>
              Let&apos;s read data from the chain. Every account on MOI has a{" "}
              <strong className="text-white">TDU</strong> (Token Distribution
              Unit) — a list of all assets they hold with their balances.
            </p>

            <Callout type="architecture" title="What is TDU?">
              TDU is MOI&apos;s equivalent of checking your token balances.{" "}
              <Code>provider.getTDU(address)</Code> returns an
              array of <Code>{`{ asset_id, amount }`}</Code>{" "}
              objects.
            </Callout>

            <p>Here&apos;s the function shell:</p>
            <CodeBlock
              code={`export async function getBadgeBalance(address) {
  // 1. Query the chain for this address's assets
  // 2. Find the entry matching our soulbound asset ID
  // 3. Return the balance as a string (or '0' if not found)
}`}
              language="javascript"
              filename="src/lib/logic.js"
            />

            <h4 className="font-heading text-sm font-semibold text-white">
              Walk through the approach:
            </h4>
            <ol className="list-decimal list-inside space-y-2 text-zinc-400 text-sm">
              <li>
                Call <Code>provider.getTDU(address)</Code> — what
                does it return?
              </li>
              <li>
                Use <Code>.find()</Code> to match{" "}
                <Code>asset_id === SOULBOUND_CONFIG.ASSET_ID</Code>
              </li>
              <li>
                Handle the case where entry doesn&apos;t exist (new user, no
                badges)
              </li>
            </ol>

            <CollapsibleHint title="Show hint">
              <CodeBlock
                code={`const tdu = await provider.getTDU(address);
const entry = tdu?.find(e => e.asset_id === SOULBOUND_CONFIG.ASSET_ID);
return entry ? BigInt(entry.amount).toString() : '0';`}
                language="javascript"
              />
            </CollapsibleHint>

            <Callout type="insight" title="Why BigInt?">
              We use <Code>BigInt</Code> because token amounts on
              MOI can exceed JavaScript&apos;s safe integer limit (2^53 - 1).
              Always convert with <Code>BigInt()</Code> before
              doing math on token amounts.
            </Callout>

            <p>
              Click{" "}
              <span className="text-moi-green font-semibold">
                &quot;Verify&quot;
              </span>{" "}
              in the app to check your implementation.
            </p>
          </Checkpoint>

          {/* Checkpoint 3 ─ issueBadge() */}
          <Checkpoint id="cp-3" number={3} title="Implement issueBadge()">
            <p>
              Now you&apos;ll mint a badge. This is where you interact with the
              deployed contract using the <Code>AssetDriver</Code>
              .
            </p>

            {/* 3 concept boxes */}
            <div className="grid gap-3">
              <div className="rounded-lg border border-moi-border bg-moi-dark p-4">
                <p className="text-xs font-heading font-semibold text-moi-green mb-1">
                  AssetDriver
                </p>
                <p className="text-xs text-zinc-400">
                  Like a LogicDriver but for asset contracts. Gives you typed
                  access to the contract&apos;s routines.
                </p>
              </div>
              <div className="rounded-lg border border-moi-border bg-moi-dark p-4">
                <p className="text-xs font-heading font-semibold text-moi-purple mb-1">
                  RoutineOption
                </p>
                <p className="text-xs text-zinc-400">
                  Tells the network which participants are involved and what
                  lock they need.
                </p>
              </div>
              <div className="rounded-lg border border-moi-border bg-moi-dark p-4">
                <p className="text-xs font-heading font-semibold text-orange-400 mb-1">
                  LockType.MUTATE_LOCK
                </p>
                <p className="text-xs text-zinc-400">
                  Required when an interaction modifies a participant&apos;s
                  state (like adding a token to their balance).
                </p>
              </div>
            </div>

            <p>Here&apos;s the pattern:</p>
            <CodeBlock
              code={`const driver = await getAssetDriver(ASSET_ID, wallet);

const response = await driver.routines.IssueBadge(
  recipientAddress,
  new RoutineOption({
    participants: [{
      id: recipientAddress,
      lock_type: LockType.MUTATE_LOCK
    }]
  })
);

const receipt = await response.wait();
return { hash: response.hash, receipt, success: receipt.status === 0 };`}
              language="javascript"
              filename="issueBadge() pattern"
            />

            <Callout type="insight" title="Why declare participants?">
              In MOI, every interaction must declare which addresses it will
              affect. The recipient needs a{" "}
              <Code>MUTATE_LOCK</Code> because their balance will
              change. This is part of MOI&apos;s parallel execution model — it
              lets the network process non-conflicting interactions
              simultaneously.
            </Callout>

            <p>
              Click{" "}
              <span className="text-moi-green font-semibold">
                &quot;Issue Badge to Yourself&quot;
              </span>{" "}
              in the app to verify.
            </p>
          </Checkpoint>

          {/* Checkpoint 4 ─ Try Transfer */}
          <Checkpoint
            id="cp-4"
            number={4}
            title="Try to Transfer (watch it fail!)"
          >
            <p>
              This is the most important checkpoint. You&apos;re going to try to
              transfer a soulbound badge — and it&apos;s going to fail.{" "}
              <strong className="text-moi-green">
                That failure IS the lesson.
              </strong>
            </p>

            <p>
              Implement <Code>tryTransferBadge()</Code> using the
              same AssetDriver pattern but calling{" "}
              <Code>driver.routines.Transfer()</Code>:
            </p>

            <CodeBlock
              code={`const response = await driver.routines.Transfer(
  recipientAddress,
  BigInt(1),
  new RoutineOption({
    participants: [{
      id: recipientAddress,
      lock_type: LockType.MUTATE_LOCK
    }]
  })
);`}
              language="javascript"
              filename="tryTransferBadge() pattern"
            />

            <Callout type="warning" title="Expected Failure">
              When you click &quot;Attempt Transfer&quot; in the app, you&apos;ll
              see:{" "}
              <code className="font-mono text-orange-300">
                &quot;This asset is Soulbound and cannot be transferred!&quot;
              </code>{" "}
              — that&apos;s the contract doing its job.
            </Callout>

            <p className="text-moi-green font-semibold">
              That failure IS the pass. ✓
            </p>

            <Callout type="insight" title="Why this matters">
              On Ethereum, making an NFT &quot;soulbound&quot; requires
              overriding <Code>beforeTokenTransfer</Code> in
              ERC-721. On MOI, you override the{" "}
              <Code>Transfer</Code> endpoint directly in the asset
              contract. The transfer is rejected at the{" "}
              <strong className="text-white">protocol level</strong> — there&apos;s
              no way around it.
            </Callout>
          </Checkpoint>

          {/* Checkpoint 5 ─ Final Verification */}
          <Checkpoint id="cp-5" number={5} title="Final Verification">
            <p>Run the full test suite to verify everything:</p>
            <CodeBlock
              code="cd SoulBound && NODE_TLS_REJECT_UNAUTHORIZED=0 node test.js"
              language="shell"
            />
            <p>All green = challenge complete! 🎉</p>

            {/* What you learned */}
            <div className="rounded-xl border border-moi-green/20 bg-moi-green/5 p-5 mt-2">
              <h4 className="font-heading text-sm font-bold text-moi-green mb-3">
                ✅ What you learned
              </h4>
              <ul className="space-y-2 text-sm text-zinc-300">
                <li className="flex items-start gap-2">
                  <span className="text-moi-green mt-0.5 shrink-0">▸</span>
                  <span>
                    <Code>coco asset</Code> vs{" "}
                    <Code>coco</Code> — asset contracts can
                    mint/burn/transfer
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-moi-green mt-0.5 shrink-0">▸</span>
                  <span>
                    <Code>AssetFactory</Code> deploys assets with
                    custom logic
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-moi-green mt-0.5 shrink-0">▸</span>
                  <span>
                    <Code>getAssetDriver</Code> +{" "}
                    <Code>driver.routines.*</Code> for contract
                    interaction
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-moi-green mt-0.5 shrink-0">▸</span>
                  <span>
                    <Code>RoutineOption</Code> and{" "}
                    <Code>LockType</Code> for participant
                    management
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-moi-green mt-0.5 shrink-0">▸</span>
                  <span>
                    Overriding <Code>Transfer</Code> makes tokens
                    soulbound at the protocol level
                  </span>
                </li>
              </ul>
            </div>
          </Checkpoint>
        </div>

        {/* Next Challenge CTA */}
        <div className="mt-12 rounded-xl border border-moi-border bg-moi-card overflow-hidden">
          <div className="p-6">
            <p className="text-xs text-zinc-500 font-mono mb-1">
              What&apos;s Next
            </p>
            <h3 className="font-heading text-lg font-bold text-white mb-2">
              Challenge 02 — Simple Swap
            </h3>
            <p className="text-sm text-zinc-400">
              In Challenge 2, you&apos;ll build a token swap — creating fungible
              tokens and a logic contract that records trades. You&apos;ll see
              how regular <Code>coco</Code> contracts differ from{" "}
              <Code>coco asset</Code> contracts.
            </p>
          </div>
          <Link
            href="/challenges/swap"
            className="flex items-center justify-center gap-2 py-4 bg-moi-dark border-t border-moi-border text-sm font-heading font-semibold text-moi-green hover:bg-moi-green/5 transition-colors"
          >
            Start Challenge 2 →
          </Link>
        </div>
      </div>
    </>
  );
}
