import type { ThemeMode } from "@/engine/scene/types";

export interface WindowLifeProfile {
  serviceId: string;
  dayFrames: string[];
  nightFrames: string[];
  pulseMin: number;
  pulseMax: number;
}

export const windowLifeProfiles: WindowLifeProfile[] = [
  {
    serviceId: "web-dev",
    dayFrames: ["window_day_work", "window_day_service"],
    nightFrames: ["window_night_tv", "window_night_neon"],
    pulseMin: 0.75,
    pulseMax: 1,
  },
  {
    serviceId: "apps",
    dayFrames: ["window_day_work", "window_day_sport"],
    nightFrames: ["window_night_neon", "window_night_tv"],
    pulseMin: 0.72,
    pulseMax: 0.98,
  },
  {
    serviceId: "marketing",
    dayFrames: ["window_day_party", "window_day_work"],
    nightFrames: ["window_night_neon", "window_night_tv"],
    pulseMin: 0.78,
    pulseMax: 1,
  },
  {
    serviceId: "ads",
    dayFrames: ["window_day_service", "window_day_party"],
    nightFrames: ["window_night_neon", "window_night_security"],
    pulseMin: 0.74,
    pulseMax: 0.98,
  },
  {
    serviceId: "seo",
    dayFrames: ["window_day_work", "window_day_home"],
    nightFrames: ["window_night_tv", "window_night_security"],
    pulseMin: 0.76,
    pulseMax: 0.99,
  },
  {
    serviceId: "content",
    dayFrames: ["window_day_home", "window_day_party"],
    nightFrames: ["window_night_tv", "window_night_neon"],
    pulseMin: 0.78,
    pulseMax: 1,
  },
  {
    serviceId: "crm",
    dayFrames: ["window_day_service", "window_day_work"],
    nightFrames: ["window_night_security", "window_night_tv"],
    pulseMin: 0.7,
    pulseMax: 0.95,
  },
  {
    serviceId: "cybersecurity",
    dayFrames: ["window_day_sport", "window_day_work"],
    nightFrames: ["window_night_security", "window_night_repair"],
    pulseMin: 0.68,
    pulseMax: 0.92,
  },
  {
    serviceId: "backend",
    dayFrames: ["window_day_work", "window_day_service"],
    nightFrames: ["window_night_repair", "window_night_crime"],
    pulseMin: 0.73,
    pulseMax: 0.96,
  },
];

const profileMap = new Map(windowLifeProfiles.map((profile) => [profile.serviceId, profile]));

export function resolveWindowLifeFrame(
  serviceId: string,
  themeMode: ThemeMode,
  tick: number,
): { frame: string; pulse: number } {
  const profile = profileMap.get(serviceId);

  if (!profile) {
    return {
      frame: themeMode === "day" ? "window_day_home" : "window_night_tv",
      pulse: 0.85,
    };
  }

  const frames = themeMode === "day" ? profile.dayFrames : profile.nightFrames;
  const frame = frames[tick % frames.length];
  const pulseSpan = profile.pulseMax - profile.pulseMin;
  const pulse = profile.pulseMin + ((tick % 3) / 2) * pulseSpan;

  return { frame, pulse };
}
