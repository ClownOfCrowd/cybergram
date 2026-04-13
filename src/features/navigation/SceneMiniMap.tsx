"use client";

import clsx from "clsx";

import type { SceneMetrics } from "@/engine/scene/types";
import { useWorldStore } from "@/store/worldStore";

interface SceneMiniMapProps {
  metrics: SceneMetrics[];
}

const sceneLabels: Record<string, string> = {
  sky: "Небо",
  buildings: "Дом",
  yard: "Двор",
  basement: "Подвалы",
  hell: "Ад",
};

export function SceneMiniMap({ metrics }: SceneMiniMapProps) {
  const activeSceneId = useWorldStore((state) => state.activeSceneId);
  const sceneProgress = useWorldStore((state) => state.sceneProgress);
  const isMobile = useWorldStore((state) => state.isMobile);

  const jumpToScene = (startPx: number) => {
    const nextTop = Math.max(0, Math.round(startPx));
    window.scrollTo({ top: nextTop, behavior: "auto" });
  };

  return (
    <nav
      data-testid="scene-minimap"
      className={clsx(
        "fixed z-[115] rounded-sm border border-[#f5cf8a] bg-[#161126cc] p-2 text-[#f8e4b0] backdrop-blur-[1px]",
        isMobile
          ? "bottom-2 left-1/2 flex w-[calc(100%-1rem)] -translate-x-1/2 gap-1 overflow-x-auto"
          : "right-3 top-1/2 flex w-36 -translate-y-1/2 flex-col gap-1",
      )}
      aria-label="Навигация по слоям"
    >
      {metrics.map((scene) => {
        const isActive = activeSceneId === scene.id;
        const progress = Math.round((sceneProgress[scene.id] ?? 0) * 100);

        return (
          <button
            key={scene.id}
            data-testid={`jump-${scene.id}`}
            type="button"
            onClick={() => jumpToScene(scene.startPx)}
            className={clsx(
              "group flex items-center justify-between gap-2 rounded-sm border px-2 py-1 text-left text-[10px] font-bold uppercase tracking-[0.08em] transition-colors",
              isMobile ? "min-w-22" : "w-full",
              isActive
                ? "border-[#ffd27d] bg-[#35284f] text-[#ffe7b7]"
                : "border-[#7f7394] bg-[#211934] text-[#c9b8df] hover:border-[#e8b665] hover:text-[#f8e4b0]",
            )}
          >
            <span>{sceneLabels[scene.id] ?? scene.id}</span>
            <span className="text-[9px] opacity-75 group-hover:opacity-100">{progress}%</span>
          </button>
        );
      })}
    </nav>
  );
}
