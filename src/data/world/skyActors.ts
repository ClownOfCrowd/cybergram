export interface SkyActor {
  id: string;
  kind: "bird" | "plane" | "rocket" | "satellite";
  left: number;
  top: number;
  speed: "slow" | "mid" | "fast";
}

export const skyActors: SkyActor[] = [
  { id: "bird-a", kind: "bird", left: 8, top: 20, speed: "slow" },
  { id: "bird-b", kind: "bird", left: 22, top: 26, speed: "slow" },
  { id: "bird-c", kind: "bird", left: 34, top: 18, speed: "mid" },
  { id: "plane-a", kind: "plane", left: 62, top: 14, speed: "mid" },
  { id: "plane-b", kind: "plane", left: 74, top: 24, speed: "fast" },
  { id: "rocket-a", kind: "rocket", left: 86, top: 32, speed: "fast" },
  { id: "sat-a", kind: "satellite", left: 48, top: 10, speed: "slow" },
];
