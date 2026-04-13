export interface SceneHintConfig {
  sceneId: string;
  desktop: string;
  mobile?: string;
}

export interface SceneTitleConfig {
  sceneId: string;
  title: string;
}

export interface WorldContentConfig {
  onboarding: {
    storageKey: string;
    steps: string[];
  };
  hints: {
    default: string;
    byScene: SceneHintConfig[];
  };
  titles: {
    default: string;
    byScene: SceneTitleConfig[];
  };
}

export const worldContent: WorldContentConfig = {
  onboarding: {
    storageKey: "cybergram:onboarding:v2",
    steps: [
      "Прокручивайте вниз, чтобы погружаться по слоям города.",
      "В сцене дома нажимайте на окна: внутри сервисы и истории.",
      "Используйте мини-навигацию справа или внизу на мобиле для быстрых переходов.",
    ],
  },
  hints: {
    default: "Прокручивайте вниз, чтобы исследовать уровни города",
    byScene: [
      {
        sceneId: "buildings",
        desktop: "Наводите и нажимайте на светящиеся окна",
        mobile: "Нажимайте на светящиеся окна",
      },
      {
        sceneId: "yard",
        desktop: "Двор показывает ежедневные операционные процессы",
      },
      {
        sceneId: "basement",
        desktop: "Ниже расположены deep-tech зоны и теневая инфраструктура",
      },
      {
        sceneId: "hell",
        desktop: "Финальный слой: цена отсутствия цифровой системы",
      },
    ],
  },
  titles: {
    default: "Добро пожаловать в Cybergram",
    byScene: [
      {
        sceneId: "buildings",
        title: "Здесь начинается интерактив",
      },
      {
        sceneId: "yard",
        title: "Дворовой слой",
      },
      {
        sceneId: "basement",
        title: "Глубинный уровень",
      },
      {
        sceneId: "hell",
        title: "Финальный контраст",
      },
    ],
  },
};
