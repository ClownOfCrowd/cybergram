"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";

import type { SceneComponentProps } from "@/engine/scene/types";
import { buildingWindows } from "@/scenes/buildings/buildings.config";
import { InteractiveWindow } from "@/scenes/buildings/InteractiveWindow";
import { useWorldStore } from "@/store/worldStore";
import styles from "@/scenes/buildings/buildings.module.css";

gsap.registerPlugin(ScrollTrigger);

export function BuildingsScene({ sceneId, isActive }: SceneComponentProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useWorldStore((state) => state.prefersReducedMotion);
  const isMobile = useWorldStore((state) => state.isMobile);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        root.querySelectorAll("[data-tower]"),
        { y: 40 },
        {
          y: 0,
          ease: "none",
          stagger: 0.08,
          scrollTrigger: {
            trigger: root,
            start: "top 85%",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, root);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div ref={rootRef} className={`${styles.scene} pixel-art`} data-scene={sceneId}>
      <div className={styles.skyline}>
        <div className={styles.tower} data-tower style={{ left: "3%", width: "16%", height: "68%" }} />
        <div className={styles.tower} data-tower style={{ left: "19%", width: "14%", height: "76%" }} />
        <div className={styles.tower} data-tower style={{ left: "34%", width: "18%", height: "64%" }} />
        <div className={styles.tower} data-tower style={{ left: "53%", width: "14%", height: "74%" }} />
        <div className={styles.tower} data-tower style={{ left: "68%", width: "13%", height: "70%" }} />
        <div className={styles.tower} data-tower style={{ left: "82%", width: "15%", height: "62%" }} />

        {buildingWindows.map((hotspot) => (
          <InteractiveWindow key={hotspot.id} hotspot={hotspot} />
        ))}
      </div>

      <div className={styles.street} />
      <div className={styles.windowHint} style={{ opacity: isActive ? 1 : 0.5 }}>
        {isMobile ? "tap windows" : "hover + click windows"}
      </div>
    </div>
  );
}
