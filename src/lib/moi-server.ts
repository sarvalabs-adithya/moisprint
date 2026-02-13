import { JsonRpcProvider, getLogicDriver } from "js-moi-sdk";

const RPC_URL =
  process.env.MOI_RPC_URL ||
  "https://dev.voyage-rpc.moi.technology/devnet";

const PROGRESS_LOGIC_ID = process.env.SPRINT_PROGRESS_LOGIC_ID!;

let providerInstance: JsonRpcProvider | null = null;

/** Singleton provider for the MOI devnet RPC. */
export function getProvider(): JsonRpcProvider {
  if (!providerInstance) {
    providerInstance = new JsonRpcProvider(RPC_URL);
  }
  return providerInstance;
}

/** Returns the deployed SprintProgress logic ID from env. */
export function getProgressLogicId(): string {
  return PROGRESS_LOGIC_ID;
}

/** Get a LogicDriver for the SprintProgress contract (read-only). */
export async function getProgressDriver() {
  const provider = getProvider();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return getLogicDriver(PROGRESS_LOGIC_ID, provider as any);
}

/** Check if an asset exists on-chain by asset ID. */
export async function assetExists(assetId: string): Promise<boolean> {
  try {
    const provider = getProvider();
    await provider.getAssetInfoByAssetID(assetId);
    return true;
  } catch {
    return false;
  }
}

/** Get full asset info (symbol, supply, etc.) by asset ID. */
export async function getAssetInfo(assetId: string) {
  const provider = getProvider();
  return provider.getAssetInfoByAssetID(assetId);
}

/** Check if a logic contract exists on-chain by logic ID. */
export async function logicExists(logicId: string): Promise<boolean> {
  try {
    const provider = getProvider();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await getLogicDriver(logicId, provider as any);
    return true;
  } catch {
    return false;
  }
}

/** Get a user's TDU (Token Distribution Unit) — all asset balances. */
export async function getTDU(address: string) {
  const provider = getProvider();
  return provider.getTDU(address);
}
