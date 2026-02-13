import { NextRequest, NextResponse } from "next/server";
import { Wallet } from "js-moi-sdk";

/**
 * POST /api/derive
 * Body: { mnemonic: "twelve words ..." }
 * Returns: { address: "0x..." }
 *
 * Derives a MOI address from a mnemonic. Runs server-side so the SDK
 * has access to Node.js crypto. The mnemonic is not stored or logged.
 */
export async function POST(request: NextRequest) {
  try {
    const { mnemonic } = await request.json();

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
    const address = wallet.getIdentifier().toHex();

    return NextResponse.json({ address });
  } catch {
    return NextResponse.json(
      { error: "Invalid mnemonic" },
      { status: 400 }
    );
  }
}
