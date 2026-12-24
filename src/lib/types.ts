export type TaskType =
    | "chat" | "extraction" | "summarisation"
    | "codegen" | "rag" | "agentic";

export type Quality = "frontier" | "good_enough" | "cheapest";

export type ModelClass = "flagship" | "mid" | "small";

export interface ModelPrice {
    id: string;
    provider: string;
    modelClass: ModelClass;
    recommendable: boolean; // false: selectable as a current model, never suggested
    inputPerM: number;      // USD per 1M tokens
    outputPerM: number;
    cache: {
        readPerM: number;
        writePerM: number;
        minTokens: number | null;
        storagePerMHour: number | null;
    } | null;
    batchDiscount: number | null; // 0.5 means 50% off
    longContext: {
        aboveInputTokens: number;
        inputPerM: number;
        outputPerM: number;
        cacheReadPerM: number | null;
        cacheWritePerM: number | null;
    } | null;
    sourceUrl: string;
    checkedOn: string; // YYYY-MM-DD
}

export interface WorkloadLine {
    modelId: string;
    requestsPerMonth: number;
    inputTokens: number;
    outputTokens: number;
    task: TaskType;
    quality: Quality;
    cachedShare: number; // 0 to 1
    batchShare: number;  // 0 to 1
}