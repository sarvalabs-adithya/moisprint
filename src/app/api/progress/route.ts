import { NextRequest, NextResponse } from "next/server";
import { Wallet, JsonRpcProvider, getLogicDriver } from "js-moi-sdk";

const RPC_URL =
  process.env.MOI_RPC_URL ||
  "https://dev.voyage-rpc.moi.technology/devnet";

const PROGRESS_LOGIC_ID = process.env.SPRINT_PROGRESS_LOGIC_ID!;

const CHALLENGE_NAMES: Record<string, string> = {
  "1": "Soulbound Badge",
  "2": "Simple Swap",
};

/**
 * POST /api/progress
 * Body: { mnemonic: string, record?: string }
 *
 * Two modes:
 *
 * 1. record IS provided (from scaffold test.js):
 *    The scaffold already verified the challenge. We just record it
 *    on the student's actor state and return their full progress.
 *
 * 2. record is NOT provided (from website connect):
 *    Just read and return the student's current progress.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { mnemonic, record } = body;

    if (!mnemonic || typeof mnemonic !== "string") {
      return NextResponse.json(
        { error: "Missing mnemonic" },
        { status: 400 }
      );
    }

    const wallet = await Wallet.fromMnemonic(
      mnemonic.trim(),
      "m/44'/6174'/7020'/0/0"
    );
    const provider = new JsonRpcProvider(RPC_URL);
    wallet.connect(provider);

    const address = wallet.getIdentifier().toHex();

    // ── Get driver for SprintProgress ──
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let driver: any = null;
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      driver = await getLogicDriver(PROGRESS_LOGIC_ID, wallet as any);
    } catch {
      // Contract not reachable — can't read or record
    }

    // ── If scaffold is reporting a completion, record it ──
    if (record && driver) {
      const field = `ch${record}`;
      try {
        const progress = await driver.routines.GetProgress();
        if (progress?.output?.[field] !== true) {
          const methodName = `RecordChallenge${record}`;
          const ix = await driver.routines[methodName]();
          await ix.wait();
        }
      } catch {
        // Recording failed — continue to return current progress
      }
    }

    // ── Read and return current progress ──
    const challengeMap: Record<
      string,
      { name: string; complete: boolean }
    > = {};

    let progressOutput: Record<string, boolean> = {};
    if (driver) {
      try {
        const result = await driver.routines.GetProgress();
        progressOutput = result?.output || {};
      } catch {
        // Not enlisted — all false
      }
    }

    for (const [id, name] of Object.entries(CHALLENGE_NAMES)) {
      challengeMap[id] = {
        name,
        complete: progressOutput[`ch${id}`] === true,
      };
    }

    return NextResponse.json({ address, challenges: challengeMap });
  } catch {
    return NextResponse.json(
      { error: "Invalid mnemonic" },
      { status: 400 }
    );
  }
}
