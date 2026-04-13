import dynamic from "next/dynamic";

import { sceneModuleLoaders } from "@/engine/scene/sceneModules";
import type { SceneDefinition } from "@/engine/scene/types";

const SkyScene = dynamic(() => sceneModuleLoaders.sky().then((mod) => mod.SkyScene), {
  ssr: false,
});

const BuildingsScene = dynamic(
  () => sceneModuleLoaders.buildings().then((mod) => mod.BuildingsScene),
  {
    ssr: false,
  },
);

const YardScene = dynamic(() => sceneModuleLoaders.yard().then((mod) => mod.YardScene), {
  ssr: false,
});

const BasementScene = dynamic(
  () => sceneModuleLoaders.basement().then((mod) => mod.BasementScene),
  {
    ssr: false,
  },
);

const HellScene = dynamic(() => sceneModuleLoaders.hell().then((mod) => mod.HellScene), {
  ssr: false,
});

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
