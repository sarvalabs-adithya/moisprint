import { assetExists, getAssetInfo, logicExists } from "./moi-server";

export interface ChallengeVerification {
  id: string;
  name: string;
  /** Which deployed IDs the user must provide in the request body. */
  requiredIds: string[];
  /** Run on-chain verification. Returns { passed, reason? }. */
  verify: (
    deployedIds: Record<string, string>
  ) => Promise<{ passed: boolean; reason?: string }>;
}

export const challenges: Record<string, ChallengeVerification> = {
  "1": {
    id: "1",
    name: "Soulbound Badge",
    requiredIds: ["assetId"],
    verify: async (deployedIds) => {
      const { assetId } = deployedIds;
      if (!assetId) {
        return { passed: false, reason: "Missing assetId" };
      }

      // Check 1: Asset exists on-chain
      const exists = await assetExists(assetId);
      if (!exists) {
        return { passed: false, reason: "Asset not found on-chain" };
      }

      // Check 2: Symbol is "SBT"
      try {
        const info = await getAssetInfo(assetId);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const symbol = (info as any)?.symbol;
        if (symbol !== "SBT") {
          return {
            passed: false,
            reason: `Expected symbol "SBT", got "${symbol}"`,
          };
        }
      } catch {
        return { passed: false, reason: "Could not read asset info" };
      }

      return { passed: true };
    },
  },

  "2": {
    id: "2",
    name: "Simple Swap",
    requiredIds: ["logicId", "moiBtcId", "moiUsdId"],
    verify: async (deployedIds) => {
      const { logicId, moiBtcId, moiUsdId } = deployedIds;
      if (!logicId || !moiBtcId || !moiUsdId) {
        return {
          passed: false,
          reason: "Missing logicId, moiBtcId, or moiUsdId",
        };
      }

      // Check 1: Logic contract exists
      const logicOk = await logicExists(logicId);
      if (!logicOk) {
        return {
          passed: false,
          reason: "SimpleSwap logic not found on-chain",
        };
      }

      // Check 2: Both assets exist
      const btcOk = await assetExists(moiBtcId);
      if (!btcOk) {
        return { passed: false, reason: "moiBTC asset not found" };
      }

      const usdOk = await assetExists(moiUsdId);
      if (!usdOk) {
        return { passed: false, reason: "moiUSD asset not found" };
      }

      return { passed: true };
    },
  },
};
