import type { ComponentType } from "react";

export type ThemeMode = "day" | "night";

export interface ServiceDefinition {
  id: string;
  title: string;
  shortDescription: string;
  category: string;
  tags: string[];
  details: string;
}

export interface InteractiveHotspot {
  id: string;
  sceneId: string;
  serviceId: string;
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
}

export interface SceneMetrics {
  id: string;
  title: string;
  startPx: number;
  endPx: number;
  heightPx: number;
  heightVh: number;
  zIndex: number;
}

export interface SceneComponentProps {
  sceneId: string;
  metrics: SceneMetrics;
  progress: number;
  isActive: boolean;
}

export interface SceneDefinition {
  id: string;
  title: string;
  heightVh: number;
  zIndex: number;
  component: ComponentType<SceneComponentProps>;
}
