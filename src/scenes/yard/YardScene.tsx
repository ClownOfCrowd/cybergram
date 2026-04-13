"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";

import type { SceneComponentProps } from "@/engine/scene/types";
import { useWorldStore } from "@/store/worldStore";
import styles from "@/scenes/yard/yard.module.css";

gsap.registerPlugin(ScrollTrigger);

export function YardScene({ sceneId }: SceneComponentProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useWorldStore((state) => state.prefersReducedMotion);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        root.querySelectorAll("[data-yard-item]"),
        { y: 24, opacity: 0.75 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 90%",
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
      <div className={styles.ground} />
      <div className={styles.entrance} data-yard-item />

      <div className={styles.bench} data-yard-item style={{ left: "14%", bottom: "24%" }} />
      <div className={styles.bench} data-yard-item style={{ right: "12%", bottom: "25%" }} />

      <div className={styles.tree} data-yard-item style={{ left: "8%", bottom: "24%" }} />
      <div className={styles.tree} data-yard-item style={{ right: "9%", bottom: "24%" }} />

      <div className={styles.garage} data-yard-item style={{ left: "24%" }} />
      <div className={styles.garage} data-yard-item style={{ right: "24%" }} />

      <div className={styles.lampPool} data-yard-item style={{ left: "18%", bottom: "18%" }} />
      <div className={styles.lampPool} data-yard-item style={{ right: "17%", bottom: "18%" }} />

      <div className={styles.crowd} data-yard-item style={{ left: "33%", bottom: "20%" }} />
      <div className={styles.crowd} data-yard-item style={{ left: "38%", bottom: "21%" }} />
      <div className={styles.crowd} data-yard-item style={{ right: "35%", bottom: "20%" }} />

      <div className="absolute left-1/2 top-8 -translate-x-1/2 text-center text-xs font-bold uppercase tracking-[0.16em] text-[#f3ddb2] md:text-sm">
        Двор и подъезд: операционная жизнь сервиса
      </div>
    </div>
  );
}
