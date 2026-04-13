"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";

import type { SceneComponentProps } from "@/engine/scene/types";
import { useWorldStore } from "@/store/worldStore";
import styles from "@/scenes/basement/basement.module.css";

gsap.registerPlugin(ScrollTrigger);

export function BasementScene({ sceneId }: SceneComponentProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useWorldStore((state) => state.prefersReducedMotion);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.to(root.querySelectorAll("[data-room]"), {
        yPercent: -3,
        yoyo: true,
        repeat: -1,
        stagger: 0.2,
        duration: 1.4,
        ease: "sine.inOut",
      });
    }, root);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div ref={rootRef} className={`${styles.scene} pixel-art`} data-scene={sceneId}>
      <div className={styles.tunnel} />
      <div className={styles.pipe} style={{ top: "14%" }} />
      <div className={styles.pipe} style={{ top: "19%" }} />

      <div className={styles.room} data-room style={{ left: "4%" }}>
        <span className={styles.label}>Компьютерный клуб</span>
      </div>
      <div className={styles.room} data-room style={{ left: "36%" }}>
        <span className={styles.label}>Ремонт труб</span>
      </div>
      <div className={styles.room} data-room style={{ left: "68%" }}>
        <span className={styles.label}>Криминальная зона</span>
      </div>

      <div className={styles.spark} style={{ left: "63%", top: "36%" }} />
      <div className={styles.spark} style={{ left: "74%", top: "44%" }} />

      <div className="absolute left-1/2 top-8 -translate-x-1/2 text-center text-xs font-bold uppercase tracking-[0.16em] text-[#f0e6cd] md:text-sm">
        Подвалы: deep-tech и теневая инфраструктура
      </div>
    </div>
  );
}
