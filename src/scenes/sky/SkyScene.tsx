"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useMemo, useRef } from "react";

import { skyActors } from "@/data/world/skyActors";
import type { SceneComponentProps } from "@/engine/scene/types";
import { useWorldStore } from "@/store/worldStore";
import styles from "@/scenes/sky/sky.module.css";

gsap.registerPlugin(ScrollTrigger);

export function SkyScene({ sceneId, progress }: SceneComponentProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useWorldStore((state) => state.prefersReducedMotion);
  const themeMode = useWorldStore((state) => state.themeMode);
  const performanceTier = useWorldStore((state) => state.performanceTier);
  const isMobile = useWorldStore((state) => state.isMobile);

  const actorList = useMemo(() => {
    if (isMobile || performanceTier === "low") {
      return skyActors
        .filter((actor) => actor.kind === "bird" || actor.kind === "plane")
        .slice(0, 3);
    }

    return skyActors;
  }, [isMobile, performanceTier]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      const clouds = root.querySelectorAll("[data-cloud]");
      const actors = root.querySelectorAll("[data-actor]");
      const fireworks = root.querySelectorAll("[data-firework]");

      gsap.to(clouds, {
        xPercent: -14,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(actors, {
        xPercent: performanceTier === "low" ? -10 : -24,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      if (themeMode === "night" && performanceTier !== "low") {
        gsap.to(fireworks, {
          scale: 1.35,
          opacity: 0,
          duration: 1.2,
          stagger: 0.25,
          repeat: -1,
          ease: "power1.out",
        });
      }
    }, root);

    return () => ctx.revert();
  }, [performanceTier, prefersReducedMotion, themeMode]);

  return (
    <div ref={rootRef} className={`${styles.scene} pixel-art`} data-scene={sceneId}>
      <div className={styles.horizonGlow} />
      <div className={styles.cloudLayer}>
        <span className={`${styles.cloud} ${styles.cloudLarge}`} data-cloud style={{ left: "6%", top: "28%" }} />
        <span className={styles.cloud} data-cloud style={{ left: "48%", top: "22%" }} />
        <span className={`${styles.cloud} ${styles.cloudSmall}`} data-cloud style={{ left: "74%", top: "35%" }} />
      </div>

      {themeMode === "night" ? (
        <div className={styles.starLayer}>
          <span className={styles.star} style={{ left: "16%", top: "16%" }} />
          <span className={styles.star} style={{ left: "27%", top: "30%" }} />
          <span className={styles.star} style={{ left: "63%", top: "15%" }} />
          <span className={styles.star} style={{ left: "81%", top: "26%" }} />
        </div>
      ) : null}

      <div className={styles.propLayer}>
        {actorList.map((actor) => (
          <span
            key={actor.id}
            className={`${styles.actor} ${styles[actor.kind]}`}
            data-actor
            style={{ left: `${actor.left}%`, top: `${actor.top}%` }}
          />
        ))}
        {themeMode === "night" ? (
          <>
            <span className={styles.firework} data-firework style={{ left: "24%", top: "24%" }} />
            <span className={styles.firework} data-firework style={{ left: "77%", top: "30%" }} />
          </>
        ) : null}
      </div>

      <div className="absolute inset-x-0 bottom-[16%] z-20 px-4 text-center">
        <h1 className="mx-auto max-w-4xl text-3xl font-black uppercase tracking-[0.12em] text-[#241739] md:text-6xl">
          CYBERGRAM WORLD
        </h1>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#2d2a44] md:text-sm">
          Прокручивайте вниз через слои живого цифрового города
        </p>
      </div>

      <div
        className="absolute inset-x-0 bottom-2 text-center text-xs font-bold uppercase tracking-[0.2em] text-[#2e2c4f]"
        style={{ opacity: 0.45 + progress * 0.55 }}
      >
        Исследуйте
      </div>
    </div>
  );
}
