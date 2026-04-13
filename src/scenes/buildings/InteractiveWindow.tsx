"use client";

import clsx from "clsx";
import { useState } from "react";

import { sceneAtlases } from "@/assets/atlas/cityAtlas";
import { getCurrentTimeBand, resolveWindowLifeFrame } from "@/data/world/windowLife";
import type { InteractiveHotspot } from "@/engine/scene/types";
import { useServicePopup } from "@/features/popup/ServicePopupProvider";
import { Sprite } from "@/shared/sprite/Sprite";
import { useProgressEngine } from "@/system/progress/useProgressEngine";
import { useWorldStore } from "@/store/worldStore";

interface InteractiveWindowProps {
  hotspot: InteractiveHotspot;
  tick: number;
}

export function InteractiveWindow({ hotspot, tick }: InteractiveWindowProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { openService } = useServicePopup();
  const { markServiceOpened } = useProgressEngine();
  const themeMode = useWorldStore((state) => state.themeMode);
  const performanceTier = useWorldStore((state) => state.performanceTier);
  const isMobile = useWorldStore((state) => state.isMobile);
  const timeBand = getCurrentTimeBand();

  const life = resolveWindowLifeFrame(hotspot.serviceId, {
    themeMode,
    tick,
    timeBand,
    isLowPerformance: performanceTier === "low",
    isMobile,
  });

  const hitPadding = isMobile ? 1.25 : 0;

  return (
    <button
      type="button"
      aria-label={hotspot.label}
      data-testid={`window-${hotspot.serviceId}`}
      title={hotspot.label}
      className={clsx(
        "absolute rounded-[2px] border border-[#ffd38a] bg-[#f4ad4f] text-[0] transition-all duration-200",
        "min-h-5 min-w-5 touch-manipulation",
        "shadow-[0_0_8px_rgba(255,193,84,0.55)]",
        isHovered && "scale-110 bg-[#ffd58a] shadow-[0_0_16px_rgba(255,206,112,0.85)]",
      )}
      style={{
        left: `${hotspot.x - hitPadding}%`,
        top: `${hotspot.y - hitPadding}%`,
        width: `${hotspot.width + hitPadding * 2}%`,
        height: `${hotspot.height + hitPadding * 2}%`,
        opacity: life.pulse,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      onTouchStart={() => {
        setIsHovered(true);
        if (navigator.vibrate) {
          navigator.vibrate(8);
        }
      }}
      onTouchEnd={() => setIsHovered(false)}
      onClick={() => {
        openService(hotspot.serviceId);
        markServiceOpened(hotspot.serviceId);
      }}
    >
      <Sprite
        atlas={sceneAtlases.buildings}
        frame={life.frame}
        variant={isMobile ? "mobile" : "desktop"}
        className="absolute inset-0 h-full w-full"
        style={{ width: "100%", height: "100%", opacity: 0.88 }}
      />
      {hotspot.label}
    </button>
  );
}
