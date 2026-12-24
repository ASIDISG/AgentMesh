import "@/lib/config/load-env";
import { discoveryConfig, networkConfig } from "@/lib/config/runtime";

export const STELLAR_TESTNET = {
  network: "stellar-testnet",
  get horizonUrl() {
    return networkConfig(process.env).horizonUrl;
  },
  get friendbotUrl() {
    return networkConfig(process.env).friendbotUrl;
  },
  explorerUrl: "https://stellar.expert/explorer/testnet",
} as const;

export function configuredAgentAccounts(): string[] {
  return discoveryConfig(process.env).accounts;
}
