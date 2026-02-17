import type { AspectRatio, MediaType } from "./unified-prompt";

export type PlatformId =
  | "midjourney"
  | "dalle3"
  | "stable-diffusion"
  | "flux"
  | "veo3"
  | "sora2"
  | "runway-gen4"
  | "kling";

export const IMAGE_PLATFORMS: PlatformId[] = [
  "midjourney",
  "dalle3",
  "stable-diffusion",
  "flux",
];

export const VIDEO_PLATFORMS: PlatformId[] = [
  "veo3",
  "sora2",
  "runway-gen4",
  "kling",
];

export interface PlatformConstraints {
  maxPromptLength?: number;
  supportedAspectRatios: AspectRatio[] | "any";
  supportsNegativePrompt: boolean;
  supportsSeed: boolean;
  qualityOptions?: string[];
  durationOptions?: number[];
  maxDuration?: number;
  supportsCameraControl: boolean;
  supportsAudio?: boolean;
}

export interface PlatformConfig {
  id: PlatformId;
  name: string;
  icon: string;
  mediaType: MediaType;
  description: string;
  constraints: PlatformConstraints;
  outputFormat: "inline-text" | "json-api" | "structured-fields";
}

export const PLATFORM_CONFIGS: Record<PlatformId, PlatformConfig> = {
  midjourney: {
    id: "midjourney",
    name: "Midjourney",
    icon: "midjourney",
    mediaType: "image",
    description: "AI image generation via Discord/Web with inline parameters",
    constraints: {
      supportsNegativePrompt: true,
      supportsSeed: true,
      supportedAspectRatios: "any",
      supportsCameraControl: false,
    },
    outputFormat: "inline-text",
  },
  dalle3: {
    id: "dalle3",
    name: "DALL-E 3",
    icon: "dalle",
    mediaType: "image",
    description: "OpenAI image generation with limited size/quality options",
    constraints: {
      maxPromptLength: 4000,
      supportsNegativePrompt: false,
      supportsSeed: false,
      supportedAspectRatios: [
        { width: 1, height: 1, label: "1:1" },
        { width: 16, height: 9, label: "16:9" },
        { width: 9, height: 16, label: "9:16" },
      ],
      qualityOptions: ["standard", "hd"],
      supportsCameraControl: false,
    },
    outputFormat: "json-api",
  },
  "stable-diffusion": {
    id: "stable-diffusion",
    name: "Stable Diffusion",
    icon: "sd",
    mediaType: "image",
    description:
      "Open-source image generation with the most granular control",
    constraints: {
      supportsNegativePrompt: true,
      supportsSeed: true,
      supportedAspectRatios: "any",
      supportsCameraControl: false,
    },
    outputFormat: "structured-fields",
  },
  flux: {
    id: "flux",
    name: "Flux",
    icon: "flux",
    mediaType: "image",
    description: "Natural language focused image generation with dual encoder",
    constraints: {
      supportsNegativePrompt: false,
      supportsSeed: true,
      supportedAspectRatios: "any",
      supportsCameraControl: false,
    },
    outputFormat: "structured-fields",
  },
  veo3: {
    id: "veo3",
    name: "Veo 3",
    icon: "veo",
    mediaType: "video",
    description: "Google video generation with native audio support",
    constraints: {
      supportsNegativePrompt: true,
      supportsSeed: true,
      supportedAspectRatios: [
        { width: 16, height: 9, label: "16:9" },
        { width: 9, height: 16, label: "9:16" },
      ],
      durationOptions: [4, 6, 8],
      maxDuration: 8,
      supportsCameraControl: false,
      supportsAudio: true,
    },
    outputFormat: "json-api",
  },
  sora2: {
    id: "sora2",
    name: "Sora 2",
    icon: "sora",
    mediaType: "video",
    description: "OpenAI video generation with storyboard-style prompts",
    constraints: {
      supportsNegativePrompt: false,
      supportsSeed: false,
      supportedAspectRatios: [
        { width: 16, height: 9, label: "16:9" },
        { width: 9, height: 16, label: "9:16" },
        { width: 1, height: 1, label: "1:1" },
      ],
      maxDuration: 20,
      supportsCameraControl: false,
      supportsAudio: false,
    },
    outputFormat: "json-api",
  },
  "runway-gen4": {
    id: "runway-gen4",
    name: "Runway Gen-4",
    icon: "runway",
    mediaType: "video",
    description: "Video generation with camera controls and physics-based descriptions",
    constraints: {
      maxPromptLength: 1000,
      supportsNegativePrompt: false,
      supportsSeed: true,
      supportedAspectRatios: [
        { width: 16, height: 9, label: "16:9" },
        { width: 9, height: 16, label: "9:16" },
        { width: 4, height: 3, label: "4:3" },
        { width: 3, height: 4, label: "3:4" },
        { width: 21, height: 9, label: "21:9" },
        { width: 1, height: 1, label: "1:1" },
      ],
      durationOptions: [2, 3, 4, 5, 6, 7, 8, 9, 10],
      maxDuration: 10,
      supportsCameraControl: true,
      supportsAudio: false,
    },
    outputFormat: "json-api",
  },
  kling: {
    id: "kling",
    name: "Kling",
    icon: "kling",
    mediaType: "video",
    description: "Video generation with normalized CFG, multi-shot, and audio",
    constraints: {
      maxPromptLength: 2500,
      supportsNegativePrompt: true,
      supportsSeed: false,
      supportedAspectRatios: [
        { width: 16, height: 9, label: "16:9" },
        { width: 9, height: 16, label: "9:16" },
        { width: 1, height: 1, label: "1:1" },
      ],
      durationOptions: [5, 10],
      maxDuration: 10,
      supportsCameraControl: true,
      supportsAudio: true,
    },
    outputFormat: "json-api",
  },
};
