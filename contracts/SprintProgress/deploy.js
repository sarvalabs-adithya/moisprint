import { Wallet, JsonRpcProvider, LogicFactory } from "js-moi-sdk";
import manifest from "./sprintprogress.json" with { type: "json" };

// Admin mnemonic — the account that deploys SprintProgress
const MNEMONIC = process.env.ADMIN_MNEMONIC;
const RPC_URL =
  process.env.MOI_RPC_URL ||
  "https://dev.voyage-rpc.moi.technology/devnet";

async function main() {
  if (!MNEMONIC) {
    console.error("Error: ADMIN_MNEMONIC environment variable is required.");
    console.error("Usage: ADMIN_MNEMONIC='your twelve word mnemonic ...' node deploy.js");
    process.exit(1);
  }

  const provider = new JsonRpcProvider(RPC_URL);
  const wallet = await Wallet.fromMnemonic(
    MNEMONIC,
    "m/44'/6174'/7020'/0/0"
  );
  wallet.connect(provider);

  console.log("Deploying SprintProgress...");
  console.log("Admin:", wallet.getIdentifier().toHex());

  const factory = new LogicFactory(manifest, wallet);
  const deployIx = await factory.deploy("Init");
  const result = await deployIx.result();

  console.log("\n✅ Deployed successfully!");
  console.log("\nSPRINT_PROGRESS_LOGIC_ID=" + result.logic_id);
  console.log("\nAdd this to your .env.local");
}

main().catch(console.error);
