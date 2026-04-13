"use client";

import clsx from "clsx";
import { useState } from "react";

import type { InteractiveHotspot } from "@/engine/scene/types";
import { useServicePopup } from "@/features/popup/ServicePopupProvider";
import { useProgressEngine } from "@/system/progress/useProgressEngine";

interface InteractiveWindowProps {
  hotspot: InteractiveHotspot;
}

export function InteractiveWindow({ hotspot }: InteractiveWindowProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { openService } = useServicePopup();
  const { markServiceOpened } = useProgressEngine();

  return (
    <button
      type="button"
      aria-label={hotspot.label}
      className={clsx(
        "absolute rounded-[2px] border border-[#ffd38a] bg-[#f4ad4f] text-[0] transition-all duration-200",
        "shadow-[0_0_8px_rgba(255,193,84,0.55)]",
        isHovered && "scale-110 bg-[#ffd58a] shadow-[0_0_16px_rgba(255,206,112,0.85)]",
      )}
      style={{
        left: `${hotspot.x}%`,
        top: `${hotspot.y}%`,
        width: `${hotspot.width}%`,
        height: `${hotspot.height}%`,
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
      {hotspot.label}
    </button>
  );
}
