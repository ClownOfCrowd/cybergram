export const sceneModuleLoaders = {
  sky: () => import("@/scenes/sky/SkyScene"),
  buildings: () => import("@/scenes/buildings/BuildingsScene"),
  yard: () => import("@/scenes/yard/YardScene"),
  basement: () => import("@/scenes/basement/BasementScene"),
  hell: () => import("@/scenes/hell/HellScene"),
};

export type SceneId = keyof typeof sceneModuleLoaders;

export function isSceneId(sceneId: string): sceneId is SceneId {
  return sceneId in sceneModuleLoaders;
}

export function preloadSceneById(sceneId: SceneId) {
  const loader = sceneModuleLoaders[sceneId];
  if (!loader) {
    return;
  }

  void loader();
}

export function getNeighborSceneIds(sceneIds: SceneId[], activeSceneId: string): SceneId[] {
  const activeIndex = sceneIds.findIndex((sceneId) => sceneId === activeSceneId);

  if (activeIndex === -1) {
    return [];
  }

  const result: SceneId[] = [];
  const prev = sceneIds[activeIndex - 1];
  const next = sceneIds[activeIndex + 1];

  if (prev && prev in sceneModuleLoaders) {
    result.push(prev as SceneId);
  }

  if (next && next in sceneModuleLoaders) {
    result.push(next as SceneId);
  }

  return result;
}
