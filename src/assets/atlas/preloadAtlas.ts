import { sceneAtlases } from "@/assets/atlas/cityAtlas";

const loadedAtlas = new Set<string>();

export function preloadSceneAtlas(sceneId: keyof typeof sceneAtlases) {
  const atlas = sceneAtlases[sceneId];
  if (!atlas || loadedAtlas.has(atlas.src) || typeof window === "undefined") {
    return;
  }

  const image = new Image();
  image.src = atlas.src;
  loadedAtlas.add(atlas.src);
}
