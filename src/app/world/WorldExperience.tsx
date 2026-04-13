"use client";

import { useEffect, useMemo, useState } from "react";

import { InteractionManager } from "@/features/interaction/InteractionManager";
import { SceneMiniMap } from "@/features/navigation/SceneMiniMap";
import { OnboardingGuide } from "@/features/onboarding/OnboardingGuide";
import { ServicePopupProvider } from "@/features/popup/ServicePopupProvider";
import { WorldDataProvider, useWorldData } from "@/features/world-data/WorldDataProvider";
import type { SceneId } from "@/engine/scene/sceneModules";
import { SceneHost } from "@/engine/scene/SceneHost";
import { buildSceneMetrics } from "@/engine/scene/sceneMetrics";
import {
  getNeighborSceneIds,
  isSceneId,
  preloadSceneById,
} from "@/engine/scene/sceneModules";
import { ScrollEngineController } from "@/engine/scroll/ScrollEngineController";
import { preloadSceneAtlas } from "@/assets/atlas/preloadAtlas";
import { useTimeTheme } from "@/system/theme/useTimeTheme";
import { useProgressEngine } from "@/system/progress/useProgressEngine";
import { useWorldStore } from "@/store/worldStore";

function HudPanel() {
  const activeSceneId = useWorldStore((state) => state.activeSceneId);
  const themeMode = useWorldStore((state) => state.themeMode);
  const completion = useProgressEngine().completion;
  const { source, errors } = useWorldData();

  return (
    <aside className="pointer-events-none fixed left-3 top-3 z-[111] flex flex-col gap-2 rounded-sm border border-[#f6d082] bg-[#171325cc] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.09em] text-[#f8e5ae]">
      <p>Сцена: {activeSceneId}</p>
      <p>Тема: {themeMode}</p>
      <p>Источник: {source}</p>
      <p>Открыто сервисов: {completion.viewedCount}</p>
      {errors.length > 0 ? <p>Fallback: {errors.length}</p> : null}
    </aside>
  );
}

function WorldRuntime() {
  const [viewportHeight, setViewportHeight] = useState(1);
  const setThemeMode = useWorldStore((state) => state.setThemeMode);
  const activeSceneId = useWorldStore((state) => state.activeSceneId);
  const { scenes, totalWorldHeightVh } = useWorldData();

  useTimeTheme(setThemeMode);

  useEffect(() => {
    const sync = () => setViewportHeight(Math.max(window.innerHeight, 1));
    sync();
    window.addEventListener("resize", sync, { passive: true });
    return () => window.removeEventListener("resize", sync);
  }, []);

  useEffect(() => {
    const sceneIds = scenes.map((scene) => scene.id).filter(isSceneId) as SceneId[];
    const neighbors = getNeighborSceneIds(sceneIds, activeSceneId);

    if (activeSceneId && sceneIds.includes(activeSceneId as SceneId)) {
      preloadSceneById(activeSceneId as SceneId);
      preloadSceneAtlas(activeSceneId as SceneId);
    }

    neighbors.forEach((sceneId) => {
      preloadSceneById(sceneId);
      preloadSceneAtlas(sceneId);
    });
  }, [activeSceneId, scenes]);

  const sceneMetrics = useMemo(
    () => buildSceneMetrics(scenes, viewportHeight),
    [scenes, viewportHeight],
  );

  const worldHeight = sceneMetrics.at(-1)?.endPx ?? viewportHeight;

  return (
    <div className="world-root">
      <ServicePopupProvider>
        <ScrollEngineController metrics={sceneMetrics} worldHeight={worldHeight} />
        <SceneHost scenes={scenes} metrics={sceneMetrics} />
        <HudPanel />
        <SceneMiniMap metrics={sceneMetrics} />
        <InteractionManager />
        <OnboardingGuide />
      </ServicePopupProvider>
      <div aria-hidden className="pointer-events-none" style={{ height: `${totalWorldHeightVh}vh` }} />
    </div>
  );
}

export function WorldExperience() {
  return (
    <WorldDataProvider>
      <WorldRuntime />
    </WorldDataProvider>
  );
}
