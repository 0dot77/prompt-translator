export type MediaType = "image" | "video";

export interface AspectRatio {
  width: number;
  height: number;
  label: string;
}

export type CameraType =
  | "pan"
  | "tilt"
  | "zoom"
  | "roll"
  | "dolly"
  | "orbit"
  | "static";

export type CameraDirection =
  | "left"
  | "right"
  | "up"
  | "down"
  | "in"
  | "out"
  | "clockwise"
  | "counterclockwise";

export interface CameraMovement {
  type: CameraType;
  direction?: CameraDirection;
  intensity: number; // 0-10
}

export interface ReferenceImage {
  id: string;
  dataUrl: string;
  purpose: "style" | "content" | "character" | "general";
  weight?: number; // 0-1
}

export interface VideoOptions {
  duration: number; // seconds
  camera?: CameraMovement;
  generateAudio: boolean;
  storyboardNotes?: string;
}

export interface UnifiedPrompt {
  id: string;
  createdAt: number;
  updatedAt: number;

  // Core
  text: string;
  negativePrompt: string;
  mediaType: MediaType;

  // Normalized parameters (1-10 scale)
  aspectRatio: AspectRatio;
  quality: number;
  styleStrength: number;
  seed?: number;

  // Video-specific
  video?: VideoOptions;

  // References
  references: ReferenceImage[];

  // Target platforms
  targetPlatforms: string[];

  // Metadata
  isFavorite: boolean;
  tags: string[];
  title?: string;
}

export function createDefaultPrompt(): UnifiedPrompt {
  return {
    id: crypto.randomUUID(),
    createdAt: Date.now(),
    updatedAt: Date.now(),
    text: "",
    negativePrompt: "",
    mediaType: "image",
    aspectRatio: { width: 1, height: 1, label: "1:1" },
    quality: 7,
    styleStrength: 5,
    video: undefined,
    references: [],
    targetPlatforms: [],
    isFavorite: false,
    tags: [],
  };
}

export const PRESET_ASPECT_RATIOS: AspectRatio[] = [
  { width: 1, height: 1, label: "1:1" },
  { width: 4, height: 3, label: "4:3" },
  { width: 3, height: 4, label: "3:4" },
  { width: 16, height: 9, label: "16:9" },
  { width: 9, height: 16, label: "9:16" },
  { width: 21, height: 9, label: "21:9" },
  { width: 3, height: 2, label: "3:2" },
  { width: 2, height: 3, label: "2:3" },
];
