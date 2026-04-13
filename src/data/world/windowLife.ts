import type { ThemeMode } from "@/engine/scene/types";

export type TimeBand = "morning" | "day" | "evening" | "night";

export interface WindowLifeProfile {
  serviceId: string;
  framesByBand: Record<TimeBand, string[]>;
  pulseMin: number;
  pulseMax: number;
}

interface ResolveWindowLifeOptions {
  themeMode: ThemeMode;
  tick: number;
  timeBand: TimeBand;
  isLowPerformance: boolean;
  isMobile: boolean;
}

export const windowLifeProfiles: WindowLifeProfile[] = [
  {
    serviceId: "web-dev",
    framesByBand: {
      morning: ["window_day_work", "window_day_service"],
      day: ["window_day_work", "window_day_service"],
      evening: ["window_day_home", "window_night_tv"],
      night: ["window_night_tv", "window_night_neon"],
    },
    pulseMin: 0.75,
    pulseMax: 1,
  },
  {
    serviceId: "apps",
    framesByBand: {
      morning: ["window_day_work", "window_day_sport"],
      day: ["window_day_work", "window_day_sport"],
      evening: ["window_day_party", "window_night_tv"],
      night: ["window_night_neon", "window_night_tv"],
    },
    pulseMin: 0.72,
    pulseMax: 0.98,
  },
  {
    serviceId: "marketing",
    framesByBand: {
      morning: ["window_day_work", "window_day_service"],
      day: ["window_day_party", "window_day_work"],
      evening: ["window_day_party", "window_night_neon"],
      night: ["window_night_neon", "window_night_tv"],
    },
    pulseMin: 0.78,
    pulseMax: 1,
  },
  {
    serviceId: "ads",
    framesByBand: {
      morning: ["window_day_service", "window_day_work"],
      day: ["window_day_service", "window_day_party"],
      evening: ["window_day_party", "window_night_neon"],
      night: ["window_night_neon", "window_night_security"],
    },
    pulseMin: 0.74,
    pulseMax: 0.98,
  },
  {
    serviceId: "seo",
    framesByBand: {
      morning: ["window_day_work", "window_day_home"],
      day: ["window_day_work", "window_day_home"],
      evening: ["window_day_home", "window_night_tv"],
      night: ["window_night_tv", "window_night_security"],
    },
    pulseMin: 0.76,
    pulseMax: 0.99,
  },
  {
    serviceId: "content",
    framesByBand: {
      morning: ["window_day_home", "window_day_work"],
      day: ["window_day_home", "window_day_party"],
      evening: ["window_day_party", "window_night_tv"],
      night: ["window_night_tv", "window_night_neon"],
    },
    pulseMin: 0.78,
    pulseMax: 1,
  },
  {
    serviceId: "crm",
    framesByBand: {
      morning: ["window_day_service", "window_day_work"],
      day: ["window_day_service", "window_day_work"],
      evening: ["window_night_tv", "window_night_security"],
      night: ["window_night_security", "window_night_tv"],
    },
    pulseMin: 0.7,
    pulseMax: 0.95,
  },
  {
    serviceId: "cybersecurity",
    framesByBand: {
      morning: ["window_day_work", "window_day_sport"],
      day: ["window_day_sport", "window_day_work"],
      evening: ["window_night_security", "window_night_repair"],
      night: ["window_night_security", "window_night_repair"],
    },
    pulseMin: 0.68,
    pulseMax: 0.92,
  },
  {
    serviceId: "backend",
    framesByBand: {
      morning: ["window_day_work", "window_day_service"],
      day: ["window_day_work", "window_day_service"],
      evening: ["window_night_repair", "window_night_tv"],
      night: ["window_night_repair", "window_night_crime"],
    },
    pulseMin: 0.73,
    pulseMax: 0.96,
  },
];

const profileMap = new Map(windowLifeProfiles.map((profile) => [profile.serviceId, profile]));

export function getCurrentTimeBand(date: Date = new Date()): TimeBand {
  const hour = date.getHours();
  if (hour >= 6 && hour < 12) {
    return "morning";
  }
  if (hour >= 12 && hour < 18) {
    return "day";
  }
  if (hour >= 18 && hour < 23) {
    return "evening";
  }
  return "night";
}

function getFallbackFrame(themeMode: ThemeMode) {
  return themeMode === "day" ? "window_day_home" : "window_night_tv";
}

export function resolveWindowLifeFrame(
  serviceId: string,
  options: ResolveWindowLifeOptions,
): { frame: string; pulse: number } {
  const { themeMode, tick, timeBand, isLowPerformance, isMobile } = options;
  const profile = profileMap.get(serviceId);

  if (!profile) {
    return {
      frame: getFallbackFrame(themeMode),
      pulse: 0.85,
    };
  }

  const cadenceDivider = isLowPerformance ? 3 : isMobile ? 2 : 1;
  const normalizedTick = Math.floor(tick / cadenceDivider);
  const frames = profile.framesByBand[timeBand] ??
    (themeMode === "day" ? profile.framesByBand.day : profile.framesByBand.night);
  const frame = frames[normalizedTick % frames.length] ?? getFallbackFrame(themeMode);

  const pulseSpan = profile.pulseMax - profile.pulseMin;
  const pulse = profile.pulseMin + ((normalizedTick % 3) / 2) * pulseSpan;

  return { frame, pulse };
}
