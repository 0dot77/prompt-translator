import type { PlatformId } from "./platform-config";

export type ModelStatus =
  | "not-loaded"
  | "checking-cache"
  | "downloading"
  | "loading"
  | "ready"
  | "error"
  | "unsupported";

export type InferenceBackend = "webgpu" | "wasm" | "chrome-ai" | "none";

export interface ModelProgress {
  status: ModelStatus;
  backend: InferenceBackend;
  progress: number; // 0-100
  downloadedMB?: number;
  totalMB?: number;
  modelId: string;
  error?: string;
}

export type WorkerRequest =
  | { type: "load-model"; modelId: string; backend: InferenceBackend }
  | {
      type: "optimize-prompt";
      promptText: string;
      platform: PlatformId;
      systemPrompt: string;
    }
  | { type: "abort" };

export type WorkerResponse =
  | { type: "progress"; data: ModelProgress }
  | { type: "model-ready"; backend: InferenceBackend }
  | { type: "token"; token: string }
  | { type: "result"; text: string }
  | { type: "error"; message: string };
