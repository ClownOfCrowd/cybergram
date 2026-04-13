"use client";

import { useEffect, useMemo } from "react";

import { getActiveSceneId, getSceneProgressMap } from "@/engine/scene/sceneMetrics";
import type { SceneMetrics } from "@/engine/scene/types";
import { ScrollManager } from "@/engine/scroll/ScrollManager";
import {
  ensureScrollTrigger,
  refreshScrollTrigger,
} from "@/engine/scroll/ScrollTriggerBridge";
import { getPerformanceTier } from "@/system/perf/performanceTier";
import { useWorldStore } from "@/store/worldStore";

interface ScrollEngineControllerProps {
  metrics: SceneMetrics[];
  worldHeight: number;
}

export function ScrollEngineController({
  metrics,
  worldHeight,
}: ScrollEngineControllerProps) {
  const setCameraState = useWorldStore((state) => state.setCameraState);
  const setRuntimeProfile = useWorldStore((state) => state.setRuntimeProfile);

  const serializedMetrics = useMemo(() => JSON.stringify(metrics), [metrics]);

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    setRuntimeProfile({
      isMobile,
      prefersReducedMotion,
      performanceTier: getPerformanceTier(),
    });
  }, [setRuntimeProfile]);

  useEffect(() => {
    ensureScrollTrigger();
    refreshScrollTrigger();

    const manager = new ScrollManager({
      getWorldHeight: () => worldHeight,
      onFrame: ({ cameraY, viewportHeight, worldHeight: frameWorldHeight }) => {
        const sceneProgress = getSceneProgressMap(metrics, cameraY);
        const activeSceneId = getActiveSceneId(metrics, cameraY);

        setCameraState({
          cameraY,
          viewportHeight,
          worldHeight: frameWorldHeight,
          activeSceneId,
          sceneProgress,
        });
      },
    });

    manager.mount();

    return () => {
      manager.unmount();
    };
  }, [metrics, serializedMetrics, setCameraState, worldHeight]);

  return null;
}
