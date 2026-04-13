"use client";

import { useEffect } from "react";

import type { ThemeMode } from "@/engine/scene/types";

function resolveThemeByHour(hour: number): ThemeMode {
  return hour >= 6 && hour < 20 ? "day" : "night";
}

export function useTimeTheme(onThemeChange: (theme: ThemeMode) => void) {
  useEffect(() => {
    const updateTheme = () => {
      const now = new Date();
      const theme = resolveThemeByHour(now.getHours());
      onThemeChange(theme);
      document.body.dataset.theme = theme;
    };

    updateTheme();

    const intervalId = window.setInterval(updateTheme, 60_000);
    return () => window.clearInterval(intervalId);
  }, [onThemeChange]);
}
