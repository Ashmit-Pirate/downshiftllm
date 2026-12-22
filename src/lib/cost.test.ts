import { expect, test } from "vitest";
import { baselineCost } from "./cost";

test("calculates monthly cost from per-million prices", () => {
    const cost = baselineCost(
        {
            modelId: "x", requestsPerMonth: 1000, inputTokens: 2000, outputTokens: 500,
            task: "chat", quality: "good_enough", cachedShare: 0, batchShare: 0
        },
        { id: "x", provider: "test", inputPerM: 1, outputPerM: 4 },
    );
    expect(cost).toBe(4);
});