"use client";

import { useEffect, useMemo, useState } from "react";

import { useWorldStore } from "@/store/worldStore";

const ONBOARDING_KEY = "cybergram:onboarding:v2";

const steps = [
  "Прокручивайте вниз, чтобы погружаться по слоям города.",
  "В сцене дома нажимайте на окна: внутри сервисы и истории.",
  "Используйте мини-навигацию справа или внизу на мобиле для быстрых переходов.",
];

export function OnboardingGuide() {
  const [isVisible, setIsVisible] = useState(false);
  const [step, setStep] = useState(0);
  const activeSceneId = useWorldStore((state) => state.activeSceneId);
  const isMobile = useWorldStore((state) => state.isMobile);

  const contextualTitle = useMemo(() => {
    if (activeSceneId === "buildings") {
      return "Здесь начинается интерактив";
    }

    if (activeSceneId === "yard") {
      return "Дворовой слой";
    }

    if (activeSceneId === "basement") {
      return "Глубинный уровень";
    }

    if (activeSceneId === "hell") {
      return "Финальный контраст";
    }

    return "Добро пожаловать в Cybergram";
  }, [activeSceneId]);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      const wasSeen = window.localStorage.getItem(ONBOARDING_KEY) === "1";
      setIsVisible(!wasSeen);
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <aside
      data-testid="onboarding-guide"
      className="fixed bottom-4 left-1/2 z-[118] w-[min(94vw,460px)] -translate-x-1/2 rounded-sm border border-[#f2cf86] bg-[#171126eb] p-3 text-[#f9e8bc] shadow-[0_0_0_2px_rgba(249,202,113,0.2)]"
    >
      <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#ffd485]">{contextualTitle}</p>
      <p className="mt-2 text-sm leading-relaxed">{steps[step]}</p>

      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="text-[10px] uppercase tracking-[0.12em] text-[#d6c598]">
          Шаг {step + 1} / {steps.length} {isMobile ? "• mobile" : "• desktop"}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="rounded-sm border border-[#7d7094] px-2 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#d2c3e8]"
            onClick={() => {
              window.localStorage.setItem(ONBOARDING_KEY, "1");
              setIsVisible(false);
            }}
          >
            Пропустить
          </button>

          <button
            type="button"
            className="rounded-sm border border-[#f3cd82] bg-[#3a2a57] px-2 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#ffe8b7]"
            onClick={() => {
              if (step >= steps.length - 1) {
                window.localStorage.setItem(ONBOARDING_KEY, "1");
                setIsVisible(false);
                return;
              }

              setStep((prev) => prev + 1);
            }}
          >
            {step >= steps.length - 1 ? "Готово" : "Далее"}
          </button>
        </div>
      </div>
    </aside>
  );
}
