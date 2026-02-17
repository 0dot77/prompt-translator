import type { CameraMovement } from "@/lib/types/unified-prompt";

/**
 * Convert camera movement to a natural language description
 * (for Sora 2, Runway Gen-4 prompt text embedding)
 */
export function cameraToText(camera: CameraMovement): string {
  if (camera.type === "static") return "static camera, locked off shot";

  const intensityWord =
    camera.intensity <= 3 ? "slowly" : camera.intensity <= 7 ? "smoothly" : "dramatically";

  const descriptions: Record<string, string> = {
    pan: `camera ${intensityWord} pans ${camera.direction ?? "right"}`,
    tilt: `camera ${intensityWord} tilts ${camera.direction ?? "up"}`,
    zoom: `camera ${intensityWord} zooms ${camera.direction === "out" ? "out" : "in"}`,
    roll: `camera ${intensityWord} rolls ${camera.direction ?? "clockwise"}`,
    dolly: `camera ${intensityWord} dollies ${camera.direction === "out" ? "backward" : "forward"}`,
    orbit: `camera ${intensityWord} orbits around the subject`,
  };

  return descriptions[camera.type] ?? "camera moves";
}

/**
 * Convert camera movement to Runway Gen-4 numeric parameters (-10 to 10)
 */
export function cameraToRunwayParams(camera: CameraMovement): Record<string, number | boolean> {
  if (camera.type === "static") {
    return { static: true, pan: 0, tilt: 0, zoom: 0, roll: 0 };
  }

  const value = Math.round((camera.intensity / 10) * 10); // 0-10
  const signed = camera.direction === "left" || camera.direction === "up" || camera.direction === "out" || camera.direction === "counterclockwise"
    ? -value
    : value;

  const params: Record<string, number | boolean> = { static: false, pan: 0, tilt: 0, zoom: 0, roll: 0 };

  switch (camera.type) {
    case "pan":
      params.pan = signed;
      break;
    case "tilt":
      params.tilt = signed;
      break;
    case "zoom":
      params.zoom = signed;
      break;
    case "roll":
      params.roll = signed;
      break;
    case "dolly":
      params.zoom = signed;
      break;
    case "orbit":
      params.pan = value;
      break;
  }

  return params;
}

/**
 * Convert camera movement to Kling camera_control format
 */
export function cameraToKlingParams(
  camera: CameraMovement
): { type: string; config: Record<string, number> } | undefined {
  if (camera.type === "static") return undefined;

  const value = Math.round((camera.intensity / 10) * 10);
  const signed = camera.direction === "left" || camera.direction === "up" || camera.direction === "out" || camera.direction === "counterclockwise"
    ? -value
    : value;

  const config: Record<string, number> = {
    horizontal: 0,
    vertical: 0,
    pan: 0,
    tilt: 0,
    roll: 0,
    zoom: 0,
  };

  switch (camera.type) {
    case "pan":
      config.horizontal = signed;
      break;
    case "tilt":
      config.vertical = signed;
      break;
    case "zoom":
      config.zoom = signed;
      break;
    case "roll":
      config.roll = signed;
      break;
    case "dolly":
      config.zoom = signed;
      break;
    case "orbit":
      config.horizontal = value;
      config.pan = value;
      break;
  }

  return { type: "custom", config };
}
