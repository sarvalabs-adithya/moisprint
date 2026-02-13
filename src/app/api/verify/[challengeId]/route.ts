import { NextRequest, NextResponse } from "next/server";
import { challenges } from "@/lib/challenges";
import { getProgressDriver } from "@/lib/moi-server";

const MAX_CHALLENGES = 20;

/**
 * POST /api/verify/[challengeId]
 *
 * Body: { address: string, deployedIds: Record<string, string> }
 *
 * Flow:
 * 1. Validate inputs
 * 2. Optionally check if already recorded on actor state
 * 3. Run challenge-specific on-chain verification
 * 4. Return { approved: true, progressLogicId } or { approved: false, reason }
 *
 * NOTE: This API is READ-ONLY with respect to the blockchain.
 * The user's own wallet (in test.js) calls SprintProgress.RecordChallengeN().
 */
export async function POST(
  request: NextRequest,
  { params }: { params: { challengeId: string } }
) {
  try {
    const { challengeId } = params;
    const body = await request.json();
    const { address, deployedIds } = body;

    // ── Validate inputs ──
    if (!address || !deployedIds) {
      return NextResponse.json(
        { approved: false, reason: "Missing address or deployedIds" },
        { status: 400 }
      );
    }

    const chNum = parseInt(challengeId, 10);
    if (isNaN(chNum) || chNum < 1 || chNum > MAX_CHALLENGES) {
      return NextResponse.json(
        { approved: false, reason: `Challenge ID must be 1-${MAX_CHALLENGES}` },
        { status: 400 }
      );
    }

    // ── Check challenge has verification rules ──
    const challenge = challenges[challengeId];
    if (!challenge) {
      return NextResponse.json(
        { approved: false, reason: `Unknown challenge: ${challengeId}` },
        { status: 404 }
      );
    }

    // ── Check if already recorded on actor state ──
    try {
      const driver = await getProgressDriver();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const progress = await (driver as any).routines.GetProgress({
        sender: address,
      });
      const field = `ch${challengeId}`;
      if (progress?.output?.[field] === true) {
        return NextResponse.json({
          approved: false,
          reason: "Already recorded on your actor state",
        });
      }
    } catch {
      // User might not be enlisted yet — that's fine, proceed with verification
    }

    // ── Run challenge-specific on-chain verification ──
    const result = await challenge.verify(deployedIds);
    if (!result.passed) {
      return NextResponse.json({
        approved: false,
        reason: result.reason,
      });
    }

    // ── Approved ──
    // The scaffold's test.js uses progressLogicId to call RecordChallengeN()
    // from the user's own wallet. The API never writes to the blockchain.
    return NextResponse.json({
      approved: true,
      challengeId,
      challengeName: challenge.name,
      recordEndpoint: `RecordChallenge${challengeId}`,
      progressLogicId: process.env.SPRINT_PROGRESS_LOGIC_ID,
    });
  } catch (error) {
    console.error("Verify error:", error);
    return NextResponse.json(
      { approved: false, reason: "Internal verification error" },
      { status: 500 }
    );
  }
}

/** Handle CORS preflight for scaffold requests from localhost. */
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
