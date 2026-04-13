"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useMemo, useRef } from "react";

import type { SceneComponentProps } from "@/engine/scene/types";
import { useWorldData } from "@/features/world-data/WorldDataProvider";
import { InteractiveWindow } from "@/scenes/buildings/InteractiveWindow";
import { useLifeTick } from "@/system/life/useLifeTick";
import { useWorldStore } from "@/store/worldStore";
import styles from "@/scenes/buildings/buildings.module.css";

gsap.registerPlugin(ScrollTrigger);

export function BuildingsScene({ sceneId, isActive }: SceneComponentProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useWorldStore((state) => state.prefersReducedMotion);
  const isMobile = useWorldStore((state) => state.isMobile);
  const performanceTier = useWorldStore((state) => state.performanceTier);
  const { hotspotsByScene } = useWorldData();
  const tick = useLifeTick(isMobile ? 2200 : 1400);
  const sceneHotspots = useMemo(
    () => hotspotsByScene.get(sceneId) ?? [],
    [hotspotsByScene, sceneId],
  );

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        root.querySelectorAll("[data-building-core]"),
        { y: 40 },
        {
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 85%",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      if (performanceTier !== "low") {
        gsap.to(root.querySelectorAll('[data-life="pulse"]'), {
          opacity: 0.45,
          duration: 1.1,
          yoyo: true,
          repeat: -1,
          stagger: 0.07,
        });
      }
    }, root);

    return () => ctx.revert();
  }, [performanceTier, prefersReducedMotion]);

  return (
    <div ref={rootRef} className={`${styles.scene} pixel-art`} data-scene={sceneId}>
      <div className={styles.skyline}>
        <div className={styles.panelBuilding} data-building-core>
          <div className={styles.panelRoof} />
          <div className={styles.panelFrames} />

          <div className={styles.panelSpriteLayer}>
            <span className={styles.panelTile} style={{ left: "6%", top: "9%" }} />
            <span className={styles.panelTile} style={{ left: "30%", top: "16%" }} />
            <span className={styles.panelTile} style={{ left: "54%", top: "12%" }} />
            <span className={styles.panelTile} style={{ left: "79%", top: "18%" }} />
          </div>

          {sceneHotspots.map((hotspot) => (
            <InteractiveWindow key={hotspot.id} hotspot={hotspot} tick={tick} />
          ))}

          <div className={styles.lifeDecor} data-life="pulse" style={{ left: "14%", top: "22%" }} />
          <div className={styles.lifeDecor} data-life="pulse" style={{ left: "34%", top: "42%" }} />
          <div className={styles.lifeDecor} data-life="pulse" style={{ left: "57%", top: "28%" }} />
          <div className={styles.lifeDecor} data-life="pulse" style={{ left: "80%", top: "56%" }} />
        </div>
      </div>

      <div className={styles.street} />
      <div className={styles.windowHint} style={{ opacity: isActive ? 1 : 0.5 }}>
        {isMobile ? "тап по окнам" : "наведите и нажмите"}
      </div>
    </div>
  );
}
