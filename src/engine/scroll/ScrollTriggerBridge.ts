import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let isRegistered = false;

export function ensureScrollTrigger() {
  if (typeof window === "undefined" || isRegistered) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  isRegistered = true;
}

export function refreshScrollTrigger() {
  if (typeof window === "undefined") {
    return;
  }

  ScrollTrigger.refresh();
}
