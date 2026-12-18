import { snapshotSchema, type PortfolioSnapshot } from "@folio/contracts";
import rawSeed from "../../../../seed/portfolio.json";

let cachedSnapshot: PortfolioSnapshot | null = null;

export function getSnapshot(): PortfolioSnapshot {
  if (!cachedSnapshot) {
    cachedSnapshot = snapshotSchema.parse(rawSeed);
  }
  return cachedSnapshot;
}
