import type { SceneDefinition } from "@/engine/scene/types";
import { BasementScene } from "@/scenes/basement/BasementScene";
import { BuildingsScene } from "@/scenes/buildings/BuildingsScene";
import { HellScene } from "@/scenes/hell/HellScene";
import { SkyScene } from "@/scenes/sky/SkyScene";
import { YardScene } from "@/scenes/yard/YardScene";

export const sceneRegistry: SceneDefinition[] = [
  {
    id: "sky",
    title: "Sky",
    heightVh: 145,
    zIndex: 10,
    component: SkyScene,
  },
  {
    id: "buildings",
    title: "Buildings",
    heightVh: 210,
    zIndex: 20,
    component: BuildingsScene,
  },
  {
    id: "yard",
    title: "Yard",
    heightVh: 160,
    zIndex: 30,
    component: YardScene,
  },
  {
    id: "basement",
    title: "Basement",
    heightVh: 180,
    zIndex: 40,
    component: BasementScene,
  },
  {
    id: "hell",
    title: "Hell",
    heightVh: 160,
    zIndex: 50,
    component: HellScene,
  },
];

export const totalWorldHeightVh = sceneRegistry.reduce(
  (sum, scene) => sum + scene.heightVh,
  0,
);
