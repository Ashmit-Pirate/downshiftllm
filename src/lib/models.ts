import type { ModelPrice } from "./types";

const OPENAI = "https://developers.openai.com/api/docs/pricing";

export const MODELS: ModelPrice[] = [
    {
        id: "gpt-6.3-astra", provider: "openai", modelClass: "flagship", recommendable: true,
        inputPerM: 8, outputPerM: 40,
        cache: { readPerM: 0.4, writePerM: 10, minTokens: 1024, storagePerMHour: null },
        batchDiscount: 0.5,
        longContext: { aboveInputTokens: 272_000, inputPerM: 16, outputPerM: 60, cacheReadPerM: 0.8, cacheWritePerM: 20 },
        sourceUrl: OPENAI, checkedOn: "2026-12-24",
    },
    {
        id: "gpt-6.2-sol", provider: "openai", modelClass: "mid", recommendable: true,
        inputPerM: 2, outputPerM: 10,
        cache: { readPerM: 0.1, writePerM: 2.5, minTokens: 1024, storagePerMHour: null },
        batchDiscount: 0.5,
        longContext: { aboveInputTokens: 272_000, inputPerM: 4, outputPerM: 15, cacheReadPerM: 0.2, cacheWritePerM: 5 },
        sourceUrl: OPENAI, checkedOn: "2026-12-24",
    },
    {
        id: "gpt-6.1-terra", provider: "openai", modelClass: "mid", recommendable: true,
        inputPerM: 1, outputPerM: 5,
        cache: { readPerM: 0.05, writePerM: 1.25, minTokens: 1024, storagePerMHour: null },
        batchDiscount: 0.5,
        longContext: { aboveInputTokens: 272_000, inputPerM: 2, outputPerM: 7.5, cacheReadPerM: 0.1, cacheWritePerM: 2.5 },
        sourceUrl: OPENAI, checkedOn: "2026-12-24",
    },
    {
        id: "gpt-6-luna", provider: "openai", modelClass: "small", recommendable: true,
        inputPerM: 0.1, outputPerM: 0.5,
        cache: { readPerM: 0.01, writePerM: 0.125, minTokens: 1024, storagePerMHour: null },
        batchDiscount: 0.5,
        longContext: { aboveInputTokens: 272_000, inputPerM: 0.2, outputPerM: 0.75, cacheReadPerM: 0.02, cacheWritePerM: 0.25 },
        sourceUrl: OPENAI, checkedOn: "2026-12-24",
    },
    {
        id: "gpt-4o", provider: "openai", modelClass: "flagship", recommendable: false,
        inputPerM: 2.5, outputPerM: 10,
        cache: { readPerM: 1.25, writePerM: 2.5, minTokens: 2048, storagePerMHour: null },
        batchDiscount: 0.5,
        longContext: null,
        sourceUrl: OPENAI, checkedOn: "2026-12-24",
    },
    {
        id: "gpt-4.1", provider: "openai", modelClass: "flagship", recommendable: false,
        inputPerM: 2, outputPerM: 8,
        cache: { readPerM: 0.5, writePerM: 2, minTokens: 2048, storagePerMHour: null },
        batchDiscount: 0.5,
        longContext: null,
        sourceUrl: OPENAI, checkedOn: "2026-12-24",
    },
    {
        id: "gpt-4.1-mini", provider: "openai", modelClass: "mid", recommendable: false,
        inputPerM: 0.4, outputPerM: 1.6,
        cache: { readPerM: 0.1, writePerM: 0.4, minTokens: 2048, storagePerMHour: null },
        batchDiscount: 0.5,
        longContext: null,
        sourceUrl: OPENAI, checkedOn: "2026-12-24",
    },
    {
        id: "gpt-4o-mini", provider: "openai", modelClass: "small", recommendable: false,
        inputPerM: 0.15, outputPerM: 0.6,
        cache: { readPerM: 0.075, writePerM: 0.15, minTokens: 2048, storagePerMHour: null },
        batchDiscount: 0.5,
        longContext: null,
        sourceUrl: OPENAI, checkedOn: "2026-12-24",
    },
];
