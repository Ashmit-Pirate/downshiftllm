export type TaskType =
    | "chat" | "extraction" | "summarisation"
    | "codegen" | "rag" | "agentic";

export type Quality = "frontier" | "good_enough" | "cheapest";

export interface ModelPrice {
    id: string;
    provider: string;
    inputPerM: number;  // USD per 1M tokens
    outputPerM: number;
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