import type { PerformanceTier } from "@/store/worldStore";

export function getPerformanceTier(): PerformanceTier {
  if (typeof window === "undefined") {
    return "medium";
  }

  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;

  if (cores <= 4 || memory <= 4) {
    return "low";
  }

  if (cores <= 8 || memory <= 8) {
    return "medium";
  }

  return "high";
}
