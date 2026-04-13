"use client";

import clsx from "clsx";
import { useState } from "react";

import { cityAtlas } from "@/assets/atlas/cityAtlas";
import { resolveWindowLifeFrame } from "@/data/world/windowLife";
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

  const life = resolveWindowLifeFrame(hotspot.serviceId, themeMode, tick);

  return (
    <button
      type="button"
      aria-label={hotspot.label}
      className={clsx(
        "absolute rounded-[2px] border border-[#ffd38a] bg-[#f4ad4f] text-[0] transition-all duration-200",
        "min-h-5 min-w-5 touch-manipulation",
        "shadow-[0_0_8px_rgba(255,193,84,0.55)]",
        isHovered && "scale-110 bg-[#ffd58a] shadow-[0_0_16px_rgba(255,206,112,0.85)]",
      )}
      style={{
        left: `${hotspot.x}%`,
        top: `${hotspot.y}%`,
        width: `${hotspot.width}%`,
        height: `${hotspot.height}%`,
        opacity: life.pulse,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      onClick={() => {
        openService(hotspot.serviceId);
        markServiceOpened(hotspot.serviceId);
      }}
    >
      <Sprite
        atlas={cityAtlas}
        frame={life.frame}
        className="absolute inset-0 h-full w-full"
        style={{ width: "100%", height: "100%", opacity: 0.88 }}
      />
      {hotspot.label}
    </button>
  );
}
