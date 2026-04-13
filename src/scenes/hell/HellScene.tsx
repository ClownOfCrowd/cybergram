"use client";

import gsap from "gsap";
import { useLayoutEffect, useRef } from "react";

import type { SceneComponentProps } from "@/engine/scene/types";
import { useWorldStore } from "@/store/worldStore";
import styles from "@/scenes/hell/hell.module.css";

export function HellScene({ sceneId }: SceneComponentProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useWorldStore((state) => state.prefersReducedMotion);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.to(root.querySelectorAll("[data-glitch]"), {
        x: "random(-2, 2)",
        y: "random(-1, 1)",
        duration: 0.08,
        repeat: -1,
        yoyo: true,
        ease: "none",
      });
    }, root);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div ref={rootRef} className={`${styles.scene} pixel-art`} data-scene={sceneId}>
      <div className={styles.crack} style={{ left: "8%", top: "66%" }} />
      <div className={styles.crack} style={{ left: "42%", top: "74%" }} />
      <div className={styles.crack} style={{ left: "74%", top: "69%" }} />

      <div className={styles.ember} data-glitch style={{ left: "17%", top: "23%" }} />
      <div className={styles.ember} data-glitch style={{ left: "66%", top: "18%" }} />
      <div className={styles.ember} data-glitch style={{ left: "82%", top: "41%" }} />

      <div className={styles.glow} data-glitch />
      <section className={styles.cta} data-glitch>
        <h2 className="text-2xl font-black uppercase tracking-[0.14em] md:text-4xl">Без системы будет ад</h2>
        <p className={styles.subtitle}>Собираем архитектуру, процессы и защиту в единый контур</p>
        <p className="mt-4 text-sm leading-relaxed md:text-base">
          Финальный слой показывает цену хаоса: потерянные заявки, уязвимости, сорванные запуски.
          Ниже этой границы начинается деградация цифрового бизнеса.
        </p>
      </section>
    </div>
  );
}
