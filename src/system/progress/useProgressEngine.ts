"use client";

import { useMemo } from "react";

import { useProgressStore } from "@/system/progress/progressStore";

export function useProgressEngine() {
  const openedServices = useProgressStore((state) => state.openedServices);
  const achievements = useProgressStore((state) => state.achievements);
  const markServiceOpened = useProgressStore((state) => state.markServiceOpened);

  const completion = useMemo(() => {
    return {
      viewedCount: openedServices.length,
      achievementsCount: achievements.length,
    };
  }, [achievements.length, openedServices.length]);

  return {
    openedServices,
    achievements,
    completion,
    markServiceOpened,
  };
}
