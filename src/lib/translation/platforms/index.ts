import type { PlatformId } from "@/lib/types/platform-config";
import { BasePlatformTranslator } from "./base-translator";
import { Dalle3Translator } from "./dalle3";
import { FluxTranslator } from "./flux";
import { MidjourneyTranslator } from "./midjourney";
import { StableDiffusionTranslator } from "./stable-diffusion";

const translatorInstances: Partial<Record<PlatformId, BasePlatformTranslator>> = {};

function getOrCreate<T extends BasePlatformTranslator>(
  id: PlatformId,
  factory: () => T
): T {
  if (!translatorInstances[id]) {
    translatorInstances[id] = factory();
  }
  return translatorInstances[id] as T;
}

export function getTranslator(id: PlatformId): BasePlatformTranslator {
  switch (id) {
    case "midjourney":
      return getOrCreate(id, () => new MidjourneyTranslator());
    case "dalle3":
      return getOrCreate(id, () => new Dalle3Translator());
    case "stable-diffusion":
      return getOrCreate(id, () => new StableDiffusionTranslator());
    case "flux":
      return getOrCreate(id, () => new FluxTranslator());
    default:
      throw new Error(`No translator registered for platform: ${id}`);
  }
}

export { BasePlatformTranslator } from "./base-translator";
