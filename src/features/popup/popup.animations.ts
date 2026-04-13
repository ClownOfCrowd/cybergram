"use client";

import gsap from "gsap";

export function animatePopupIn(element: HTMLElement, reducedMotion: boolean) {
  if (reducedMotion) {
    return;
  }

  gsap.fromTo(
    element,
    { y: 22, opacity: 0.5, scale: 0.98 },
    { y: 0, opacity: 1, scale: 1, duration: 0.3, ease: "power2.out" },
  );
}
