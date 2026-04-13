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
import { buildRuntimeSceneRegistry, getTotalWorldHeightVh } from "@/engine/scene/runtimeSceneRegistry";
import { sceneRegistry } from "@/engine/scene/sceneRegistry";
import type { SceneDefinition, ServiceDefinition } from "@/engine/scene/types";
import { fetchScenes, fetchServices } from "@/lib/api/client";

type ServiceApiItem = ServiceDefinition;
type SceneApiItem = {
  id: string;
  title: string;
  heightVh: number;
  zIndex: number;
};

type WorldDataStatus = "loading" | "ready";
type WorldDataSource = "local" | "mixed" | "api";

interface WorldDataContextValue {
  services: ServiceDefinition[];
  servicesById: Map<string, ServiceDefinition>;
  scenes: SceneDefinition[];
  totalWorldHeightVh: number;
  status: WorldDataStatus;
  source: WorldDataSource;
  errors: string[];
}

const WorldDataContext = createContext<WorldDataContextValue | null>(null);

export function WorldDataProvider({ children }: { children: ReactNode }) {
  const [apiServices, setApiServices] = useState<ServiceApiItem[] | null>(null);
  const [apiScenes, setApiScenes] = useState<SceneApiItem[] | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [status, setStatus] = useState<WorldDataStatus>("loading");

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setStatus("loading");
      const nextErrors: string[] = [];

      const [servicesResult, scenesResult] = await Promise.allSettled([
        fetchServices(),
        fetchScenes(),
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

  const source = useMemo<WorldDataSource>(() => {
    const hasApiServices = Boolean(apiServices && apiServices.length > 0);
    const hasApiScenes = Boolean(apiScenes && apiScenes.length > 0);

    if (hasApiServices && hasApiScenes) {
      return "api";
    }

    if (hasApiServices || hasApiScenes) {
      return "mixed";
    }

    return "local";
  }, [apiScenes, apiServices]);

  const contextValue = useMemo<WorldDataContextValue>(
    () => ({
      services,
      servicesById: new Map(services.map((service) => [service.id, service])),
      scenes,
      totalWorldHeightVh: getTotalWorldHeightVh(scenes),
      status,
      source,
      errors,
    }),
    [errors, scenes, services, source, status],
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
