import type { ModelPrice, WorkloadLine } from "./types";

export function baselineCost(line: WorkloadLine, price: ModelPrice): number {
    const perRequest =
        line.inputTokens * price.inputPerM + line.outputTokens * price.outputPerM;
    return (perRequest * line.requestsPerMonth) / 1_000_000;
}
