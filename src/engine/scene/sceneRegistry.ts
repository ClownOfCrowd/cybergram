import dynamic from "next/dynamic";

import type { SceneDefinition } from "@/engine/scene/types";

const SkyScene = dynamic(() => import("@/scenes/sky/SkyScene").then((mod) => mod.SkyScene), {
  ssr: false,
});

const BuildingsScene = dynamic(
  () => import("@/scenes/buildings/BuildingsScene").then((mod) => mod.BuildingsScene),
  {
    ssr: false,
  },
);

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
    heightVh: 180,
    zIndex: 20,
    component: BuildingsScene,
  },
  {
    id: "yard",
    title: "Yard",
    heightVh: 130,
    zIndex: 30,
    component: dynamic(() => Promise.resolve(() => null), { ssr: false }),
  },
  {
    id: "basement",
    title: "Basement",
    heightVh: 120,
    zIndex: 40,
    component: dynamic(() => Promise.resolve(() => null), { ssr: false }),
  },
  {
    id: "hell",
    title: "Hell",
    heightVh: 120,
    zIndex: 50,
    component: dynamic(() => Promise.resolve(() => null), { ssr: false }),
  },
];

export const totalWorldHeightVh = sceneRegistry.reduce(
  (sum, scene) => sum + scene.heightVh,
  0,
);
