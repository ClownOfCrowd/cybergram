import type { SceneDefinition } from "@/engine/scene/types";

const MIN_SCENE_HEIGHT_VH = 40;

type SceneApiItem = {
  id: string;
  title: string;
  heightVh: number;
  zIndex: number;
};

export function buildRuntimeSceneRegistry(
  baseScenes: SceneDefinition[],
  apiScenes: SceneApiItem[] | null,
): SceneDefinition[] {
  if (!apiScenes || apiScenes.length === 0) {
    return baseScenes;
  }

  const apiMap = new Map(apiScenes.map((scene) => [scene.id, scene]));

  return baseScenes.map((scene) => {
    const override = apiMap.get(scene.id);

    if (!override) {
      return scene;
    }

    return {
      ...scene,
      title: override.title,
      heightVh: Math.max(MIN_SCENE_HEIGHT_VH, override.heightVh),
      zIndex: override.zIndex,
    };
  });
}

export function getTotalWorldHeightVh(scenes: SceneDefinition[]): number {
  return scenes.reduce((sum, scene) => sum + scene.heightVh, 0);
}
