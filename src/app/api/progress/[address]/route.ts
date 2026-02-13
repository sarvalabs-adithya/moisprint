import { NextRequest, NextResponse } from "next/server";
import { getProgressDriver } from "@/lib/moi-server";

/** Known challenge names — add entries here as you create new challenges. */
const CHALLENGE_NAMES: Record<string, string> = {
  "1": "Soulbound Badge",
  "2": "Simple Swap",
  // "3": "NFT Marketplace",
  // ... add up to 20
};

const MAX_CHALLENGES = 20;

/**
 * GET /api/progress/[address]
 *
 * Reads a user's challenge completion from SprintProgress actor state.
 * Returns all 20 slots, but only names known challenges.
 *
 * If the user hasn't enlisted yet, returns all challenges as incomplete.
 */
export async function GET(
  _request: NextRequest,
  { params }: { params: { address: string } }
) {
  const { address } = params;

  // Build the default (all-false) response
  const buildResponse = (output?: Record<string, boolean>) => {
    const challengeMap: Record<
      string,
      { name: string; complete: boolean }
    > = {};

    for (let i = 1; i <= MAX_CHALLENGES; i++) {
      const key = String(i);
      const name = CHALLENGE_NAMES[key];
      if (!name) continue; // Only include known challenges in the response
      challengeMap[key] = {
        name,
        complete: output?.[`ch${i}`] ?? false,
      };
    }

    return { address, challenges: challengeMap };
  };

  try {
    const driver = await getProgressDriver();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const progress = await (driver as any).routines.GetProgress({
      sender: address,
    });

    return NextResponse.json(buildResponse(progress?.output));
  } catch {
    // Not enlisted = no progress yet
    return NextResponse.json(buildResponse());
  }
}
