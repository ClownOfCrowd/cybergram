import type { SceneDefinition, SceneMetrics } from "@/engine/scene/types";

export function buildSceneMetrics(
  scenes: SceneDefinition[],
  viewportHeight: number,
): SceneMetrics[] {
  let cursorPx = 0;

  return scenes.map((scene) => {
    const heightPx = Math.max(1, (scene.heightVh / 100) * viewportHeight);
    const metrics: SceneMetrics = {
      id: scene.id,
      title: scene.title,
      startPx: cursorPx,
      endPx: cursorPx + heightPx,
      heightPx,
      heightVh: scene.heightVh,
      zIndex: scene.zIndex,
    };

    cursorPx += heightPx;
    return metrics;
  });
}

export function getActiveSceneId(metrics: SceneMetrics[], cameraY: number): string {
  const active = metrics.find((scene) => cameraY >= scene.startPx && cameraY < scene.endPx);
  return active?.id ?? metrics.at(-1)?.id ?? "";
}

export function getSceneProgressMap(
  metrics: SceneMetrics[],
  cameraY: number,
): Record<string, number> {
  return metrics.reduce<Record<string, number>>((acc, scene) => {
    const localY = cameraY - scene.startPx;
    const progress = localY / scene.heightPx;
    acc[scene.id] = Math.min(1, Math.max(0, progress));
    return acc;
  }, {});
}
