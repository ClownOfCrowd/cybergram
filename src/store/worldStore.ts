import { create } from "zustand";

import type { ThemeMode } from "@/engine/scene/types";

export type PerformanceTier = "low" | "medium" | "high";

interface WorldState {
  cameraY: number;
  viewportHeight: number;
  worldHeight: number;
  activeSceneId: string;
  sceneProgress: Record<string, number>;
  isMobile: boolean;
  prefersReducedMotion: boolean;
  performanceTier: PerformanceTier;
  themeMode: ThemeMode;
  setCameraState: (payload: {
    cameraY: number;
    viewportHeight: number;
    worldHeight: number;
    activeSceneId: string;
    sceneProgress: Record<string, number>;
  }) => void;
  setRuntimeProfile: (payload: {
    isMobile: boolean;
    prefersReducedMotion: boolean;
    performanceTier: PerformanceTier;
  }) => void;
  setThemeMode: (themeMode: ThemeMode) => void;
}

export const useWorldStore = create<WorldState>((set) => ({
  cameraY: 0,
  viewportHeight: 1,
  worldHeight: 1,
  activeSceneId: "sky",
  sceneProgress: {},
  isMobile: false,
  prefersReducedMotion: false,
  performanceTier: "high",
  themeMode: "day",
  setCameraState: (payload) =>
    set(() => ({
      cameraY: payload.cameraY,
      viewportHeight: payload.viewportHeight,
      worldHeight: payload.worldHeight,
      activeSceneId: payload.activeSceneId,
      sceneProgress: payload.sceneProgress,
    })),
  setRuntimeProfile: (payload) =>
    set(() => ({
      isMobile: payload.isMobile,
      prefersReducedMotion: payload.prefersReducedMotion,
      performanceTier: payload.performanceTier,
    })),
  setThemeMode: (themeMode) => set(() => ({ themeMode })),
}));
