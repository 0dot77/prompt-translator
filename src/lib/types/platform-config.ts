import type { MediaType } from "./unified-prompt";

export type ModelId =
  | "sd15"
  | "sdxl"
  | "flux"
  | "noobai"
  | "pony-v6"
  | "sd35"
  | "z-image";

export type PromptStyle = "tags" | "natural" | "hybrid";

export const ALL_MODELS: ModelId[] = [
  "sd15",
  "sdxl",
  "flux",
  "noobai",
  "pony-v6",
  "sd35",
  "z-image",
];

export interface ModelConstraints {
  supportsNegativePrompt: boolean;
  promptStyle: PromptStyle;
  needsQualityTags: boolean;
  needsScoreTags: boolean;
  defaultCfg: number;
  cfgRange: [number, number];
  defaultSteps: number;
  stepsRange: [number, number];
  clipTokenLimit: number;
  textEncoders: string[];
}

export interface ModelConfig {
  id: ModelId;
  name: string;
  shortName: string;
  mediaType: MediaType;
  description: string;
  constraints: ModelConstraints;
}

export const MODEL_CONFIGS: Record<ModelId, ModelConfig> = {
  sd15: {
    id: "sd15",
    name: "Stable Diffusion 1.5",
    shortName: "SD 1.5",
    mediaType: "image",
    description: "Tag-based prompts with strong negative prompt dependency",
    constraints: {
      supportsNegativePrompt: true,
      promptStyle: "tags",
      needsQualityTags: true,
      needsScoreTags: false,
      defaultCfg: 7.5,
      cfgRange: [1, 20],
      defaultSteps: 30,
      stepsRange: [15, 50],
      clipTokenLimit: 77,
      textEncoders: ["CLIP-L/14"],
    },
  },
  sdxl: {
    id: "sdxl",
    name: "Stable Diffusion XL",
    shortName: "SDXL",
    mediaType: "image",
    description: "Hybrid tag/natural language with dual CLIP encoders",
    constraints: {
      supportsNegativePrompt: true,
      promptStyle: "hybrid",
      needsQualityTags: false,
      needsScoreTags: false,
      defaultCfg: 7,
      cfgRange: [1, 15],
      defaultSteps: 30,
      stepsRange: [15, 50],
      clipTokenLimit: 77,
      textEncoders: ["CLIP-L/14", "OpenCLIP-bigG"],
    },
  },
  flux: {
    id: "flux",
    name: "Flux",
    shortName: "Flux",
    mediaType: "image",
    description: "Natural language only, no negative prompts, low CFG",
    constraints: {
      supportsNegativePrompt: false,
      promptStyle: "natural",
      needsQualityTags: false,
      needsScoreTags: false,
      defaultCfg: 3.5,
      cfgRange: [1, 7],
      defaultSteps: 28,
      stepsRange: [4, 50],
      clipTokenLimit: 77,
      textEncoders: ["CLIP-L", "T5-XXL"],
    },
  },
  noobai: {
    id: "noobai",
    name: "NoobAI / Illustrious XL",
    shortName: "NoobAI",
    mediaType: "image",
    description: "Tag-based with quality/aesthetic tags, Danbooru formatting rules",
    constraints: {
      supportsNegativePrompt: true,
      promptStyle: "tags",
      needsQualityTags: true,
      needsScoreTags: false,
      defaultCfg: 6,
      cfgRange: [1, 12],
      defaultSteps: 28,
      stepsRange: [15, 50],
      clipTokenLimit: 77,
      textEncoders: ["CLIP-L/14", "OpenCLIP-bigG"],
    },
  },
  "pony-v6": {
    id: "pony-v6",
    name: "Pony Diffusion V6 XL",
    shortName: "Pony V6",
    mediaType: "image",
    description: "Score-tagged prompts with mandatory score_9 system",
    constraints: {
      supportsNegativePrompt: true,
      promptStyle: "tags",
      needsQualityTags: false,
      needsScoreTags: true,
      defaultCfg: 7,
      cfgRange: [1, 15],
      defaultSteps: 30,
      stepsRange: [15, 50],
      clipTokenLimit: 77,
      textEncoders: ["CLIP-L/14", "OpenCLIP-bigG"],
    },
  },
  sd35: {
    id: "sd35",
    name: "Stable Diffusion 3.5",
    shortName: "SD 3.5",
    mediaType: "image",
    description: "Triple encoder hybrid, optional negative prompts",
    constraints: {
      supportsNegativePrompt: true,
      promptStyle: "hybrid",
      needsQualityTags: false,
      needsScoreTags: false,
      defaultCfg: 5,
      cfgRange: [1, 10],
      defaultSteps: 28,
      stepsRange: [15, 50],
      clipTokenLimit: 77,
      textEncoders: ["CLIP-L/14", "OpenCLIP-bigG", "T5-XXL"],
    },
  },
  "z-image": {
    id: "z-image",
    name: "Z-Image (Tongyi)",
    shortName: "Z-Image",
    mediaType: "image",
    description: "Natural language only, 6B DiT model, no negative prompts, low CFG",
    constraints: {
      supportsNegativePrompt: false,
      promptStyle: "natural",
      needsQualityTags: false,
      needsScoreTags: false,
      defaultCfg: 4,
      cfgRange: [1, 7],
      defaultSteps: 28,
      stepsRange: [4, 50],
      clipTokenLimit: 256,
      textEncoders: ["T5"],
    },
  },
};

// Legacy aliases for compatibility
export type PlatformId = ModelId;
export const PLATFORM_CONFIGS = MODEL_CONFIGS;
export const IMAGE_PLATFORMS = ALL_MODELS;
