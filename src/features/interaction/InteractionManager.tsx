"use client";

import { useEffect, useMemo, useState } from "react";

import { useWorldStore } from "@/store/worldStore";

export function InteractionManager() {
  const activeSceneId = useWorldStore((state) => state.activeSceneId);
  const isMobile = useWorldStore((state) => state.isMobile);
  const [dismissedScenes, setDismissedScenes] = useState<string[]>([]);

  const hintText = useMemo(() => {
    if (activeSceneId === "buildings") {
      return isMobile
        ? "Нажимайте на светящиеся окна"
        : "Наводите и нажимайте на светящиеся окна";
    }

    if (activeSceneId === "yard") {
      return "Двор показывает ежедневные операционные процессы";
    }

    if (activeSceneId === "basement") {
      return "Ниже расположены deep-tech зоны и теневая инфраструктура";
    }

    if (activeSceneId === "hell") {
      return "Финальный слой: цена отсутствия цифровой системы";
    }

    return "Прокручивайте вниз, чтобы исследовать уровни города";
  }, [activeSceneId, isMobile]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDismissedScenes((prev) => {
        if (prev.includes(activeSceneId)) {
          return prev;
        }

        return [...prev, activeSceneId];
      });
    }, 4200);

    return () => window.clearTimeout(timeoutId);
  }, [activeSceneId]);

  const isHintVisible = !dismissedScenes.includes(activeSceneId);

  return (
    <div className="pointer-events-none fixed left-1/2 top-4 z-[110] w-full max-w-xl -translate-x-1/2 px-4">
      <div
        className={`rounded-sm border border-[#f9d278] bg-[#1f1a2fcc] px-3 py-2 text-center text-xs font-semibold tracking-wide text-[#f8e8b6] transition-opacity duration-500 ${
          isHintVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        {hintText}
      </div>
    </div>
  );
}
