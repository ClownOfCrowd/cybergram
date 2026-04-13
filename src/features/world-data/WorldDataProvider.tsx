"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { services as localServices } from "@/data/services/loadServices";
import { worldContent } from "@/data/world/content";
import { worldHotspots } from "@/data/world/hotspots";
import { buildRuntimeSceneRegistry, getTotalWorldHeightVh } from "@/engine/scene/runtimeSceneRegistry";
import { sceneRegistry } from "@/engine/scene/sceneRegistry";
import type {
  InteractiveHotspot,
  SceneDefinition,
  ServiceDefinition,
} from "@/engine/scene/types";
import { fetchHotspots, fetchScenes, fetchServices, fetchWorldContent } from "@/lib/api/client";
import type { WorldContentApiResponse } from "@/lib/api/contracts";

type ServiceApiItem = ServiceDefinition;
type SceneApiItem = {
  id: string;
  title: string;
  heightVh: number;
  zIndex: number;
};
type HotspotApiItem = InteractiveHotspot;
type WorldContentApiItem = WorldContentApiResponse["item"];

type WorldDataStatus = "loading" | "ready";
type WorldDataSource = "local" | "mixed" | "api";

interface WorldDataContextValue {
  services: ServiceDefinition[];
  servicesById: Map<string, ServiceDefinition>;
  scenes: SceneDefinition[];
  hotspots: InteractiveHotspot[];
  hotspotsByScene: Map<string, InteractiveHotspot[]>;
  content: WorldContentApiItem;
  totalWorldHeightVh: number;
  status: WorldDataStatus;
  source: WorldDataSource;
  errors: string[];
}

const WorldDataContext = createContext<WorldDataContextValue | null>(null);

export function WorldDataProvider({ children }: { children: ReactNode }) {
  const [apiServices, setApiServices] = useState<ServiceApiItem[] | null>(null);
  const [apiScenes, setApiScenes] = useState<SceneApiItem[] | null>(null);
  const [apiHotspots, setApiHotspots] = useState<HotspotApiItem[] | null>(null);
  const [apiContent, setApiContent] = useState<WorldContentApiItem | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [status, setStatus] = useState<WorldDataStatus>("loading");

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setStatus("loading");
      const nextErrors: string[] = [];

      const [servicesResult, scenesResult, hotspotsResult, contentResult] = await Promise.allSettled([
        fetchServices(),
        fetchScenes(),
        fetchHotspots(),
        fetchWorldContent(),
      ]);

      if (cancelled) {
        return;
      }

      if (servicesResult.status === "fulfilled") {
        setApiServices(servicesResult.value.items);
      } else {
        nextErrors.push("services: using local fallback");
      }

      if (scenesResult.status === "fulfilled") {
        setApiScenes(scenesResult.value.items);
      } else {
        nextErrors.push("scenes: using local fallback");
      }

      if (hotspotsResult.status === "fulfilled") {
        setApiHotspots(hotspotsResult.value.items);
      } else {
        nextErrors.push("hotspots: using local fallback");
      }

      if (contentResult.status === "fulfilled") {
        setApiContent(contentResult.value.item);
      } else {
        nextErrors.push("content: using local fallback");
      }

      setErrors(nextErrors);
      setStatus("ready");
    };

    void load();

    return () => {
      cancelled = true;
    };
  }, []);

  const services = useMemo<ServiceDefinition[]>(
    () => (apiServices && apiServices.length > 0 ? apiServices : localServices),
    [apiServices],
  );

  const scenes = useMemo(
    () => buildRuntimeSceneRegistry(sceneRegistry, apiScenes),
    [apiScenes],
  );

  const hotspots = useMemo<InteractiveHotspot[]>(
    () => (apiHotspots && apiHotspots.length > 0 ? apiHotspots : worldHotspots),
    [apiHotspots],
  );

  const content = useMemo<WorldContentApiItem>(
    () => apiContent ?? worldContent,
    [apiContent],
  );

  const hotspotsByScene = useMemo(() => {
    const sceneMap = new Map<string, InteractiveHotspot[]>();

    hotspots.forEach((hotspot) => {
      const bucket = sceneMap.get(hotspot.sceneId);
      if (bucket) {
        bucket.push(hotspot);
        return;
      }

      sceneMap.set(hotspot.sceneId, [hotspot]);
    });

    return sceneMap;
  }, [hotspots]);

  const source = useMemo<WorldDataSource>(() => {
    const hasApiServices = Boolean(apiServices && apiServices.length > 0);
    const hasApiScenes = Boolean(apiScenes && apiScenes.length > 0);
    const hasApiHotspots = Boolean(apiHotspots && apiHotspots.length > 0);
    const hasApiContent = Boolean(apiContent);

    if (hasApiServices && hasApiScenes && hasApiHotspots && hasApiContent) {
      return "api";
    }

    if (hasApiServices || hasApiScenes || hasApiHotspots || hasApiContent) {
      return "mixed";
    }

    return "local";
  }, [apiContent, apiHotspots, apiScenes, apiServices]);

  const contextValue = useMemo<WorldDataContextValue>(
    () => ({
      services,
      servicesById: new Map(services.map((service) => [service.id, service])),
      scenes,
      hotspots,
      hotspotsByScene,
      content,
      totalWorldHeightVh: getTotalWorldHeightVh(scenes),
      status,
      source,
      errors,
    }),
    [content, errors, hotspots, hotspotsByScene, scenes, services, source, status],
  );

  return <WorldDataContext.Provider value={contextValue}>{children}</WorldDataContext.Provider>;
}

export function useWorldData() {
  const context = useContext(WorldDataContext);

  if (!context) {
    throw new Error("useWorldData must be used within WorldDataProvider");
  }

  return context;
}
