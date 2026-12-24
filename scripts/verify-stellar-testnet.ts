#!/usr/bin/env tsx
import { Horizon } from "@stellar/stellar-sdk";
import { exitOnBadConfig } from "@/lib/config/load-env";
import { discoveryConfig } from "@/lib/config/runtime";

exitOnBadConfig("verify", ["discovery"]);
const { horizonUrl, accounts } = discoveryConfig(process.env);

if (accounts.length !== 3) {
  throw new Error("Expected exactly 3 accounts in STELLAR_AGENT_ACCOUNTS");
}

async function main(): Promise<void> {
  const server = new Horizon.Server(horizonUrl);
  for (const accountId of accounts) {
    const account = await server.loadAccount(accountId);
    const name = account.data_attr["agent.name"]
      ? Buffer.from(account.data_attr["agent.name"], "base64").toString("utf8")
      : "unnamed";
    const role = account.data_attr["agent.role"]
      ? Buffer.from(account.data_attr["agent.role"], "base64").toString("utf8")
      : "missing-role";
    console.log(`${name} (${role}) ${accountId} — OK`);
  }

  console.log("All AgentMesh identities resolve on Stellar Testnet.");
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
