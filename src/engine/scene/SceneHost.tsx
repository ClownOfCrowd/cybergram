"use client";

import { memo } from "react";

import type { SceneDefinition, SceneMetrics } from "@/engine/scene/types";
import { useWorldStore } from "@/store/worldStore";

interface SceneHostProps {
  scenes: SceneDefinition[];
  metrics: SceneMetrics[];
}

function SceneHostComponent({ scenes, metrics }: SceneHostProps) {
  const cameraY = useWorldStore((state) => state.cameraY);
  const activeSceneId = useWorldStore((state) => state.activeSceneId);
  const sceneProgress = useWorldStore((state) => state.sceneProgress);

  return (
    <div className="fixed inset-0 overflow-hidden">
      <div
        className="gpu-layer relative h-full w-full"
        style={{ transform: `translate3d(0, ${-cameraY}px, 0)` }}
      >
        {scenes.map((scene, index) => {
          const SceneComponent = scene.component;
          const sceneMetrics = metrics[index];

          return (
            <section
              key={scene.id}
              data-testid={`scene-${scene.id}`}
              className="absolute left-0 w-full"
              style={{
                top: `${sceneMetrics.startPx}px`,
                height: `${sceneMetrics.heightPx}px`,
                zIndex: scene.zIndex,
              }}
            >
              <SceneComponent
                sceneId={scene.id}
                metrics={sceneMetrics}
                progress={sceneProgress[scene.id] ?? 0}
                isActive={activeSceneId === scene.id}
              />
            </section>
          );
        })}
      </div>
      <div className="scanline-overlay" />
    </div>
  );
}

export const SceneHost = memo(SceneHostComponent);
