import type { ModelId } from "@/lib/types/platform-config";
import { BaseModelTranslator } from "./base-translator";
import { FluxTranslator } from "./flux";
import { NoobaiTranslator } from "./noobai";
import { PonyV6Translator } from "./pony-v6";
import { SD15Translator } from "./sd15";
import { SD35Translator } from "./sd35";
import { SDXLTranslator } from "./sdxl";
import { ZImageTranslator } from "./z-image";

const translatorInstances: Partial<Record<ModelId, BaseModelTranslator>> = {};

function getOrCreate<T extends BaseModelTranslator>(
  id: ModelId,
  factory: () => T
): T {
  if (!translatorInstances[id]) {
    translatorInstances[id] = factory();
  }
  return translatorInstances[id] as T;
}

export function getTranslator(id: ModelId): BaseModelTranslator {
  switch (id) {
    case "sd15":
      return getOrCreate(id, () => new SD15Translator());
    case "sdxl":
      return getOrCreate(id, () => new SDXLTranslator());
    case "flux":
      return getOrCreate(id, () => new FluxTranslator());
    case "noobai":
      return getOrCreate(id, () => new NoobaiTranslator());
    case "pony-v6":
      return getOrCreate(id, () => new PonyV6Translator());
    case "sd35":
      return getOrCreate(id, () => new SD35Translator());
    case "z-image":
      return getOrCreate(id, () => new ZImageTranslator());
    default:
      throw new Error(`No translator registered for model: ${id}`);
  }
}

export { BaseModelTranslator } from "./base-translator";
