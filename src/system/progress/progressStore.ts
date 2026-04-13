import { create } from "zustand";

interface ProgressState {
  openedServices: string[];
  achievements: string[];
  markServiceOpened: (serviceId: string) => void;
}

export const useProgressStore = create<ProgressState>((set) => ({
  openedServices: [],
  achievements: [],
  markServiceOpened: (serviceId) =>
    set((state) => {
      if (state.openedServices.includes(serviceId)) {
        return state;
      }

      const nextOpened = [...state.openedServices, serviceId];
      const nextAchievements = [...state.achievements];

      if (nextOpened.length === 3 && !nextAchievements.includes("explorer-1")) {
        nextAchievements.push("explorer-1");
      }

      return {
        openedServices: nextOpened,
        achievements: nextAchievements,
      };
    }),
}));
