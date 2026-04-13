import {
  hotspotsApiResponseSchema,
  scenesApiResponseSchema,
  servicesApiResponseSchema,
  type HotspotsApiResponse,
  type ScenesApiResponse,
  type ServicesApiResponse,
  type WorldContentApiResponse,
  worldContentApiResponseSchema,
} from "@/lib/api/contracts";

const API_TIMEOUT_MS = 5000;

async function getJson<T>(url: string, parse: (data: unknown) => T): Promise<T> {
  const controller = new AbortController();
  const timeoutId = globalThis.setTimeout(() => controller.abort(), API_TIMEOUT_MS);

  let response: Response;

  try {
    response = await fetch(url, {
      method: "GET",
      cache: "no-store",
      signal: controller.signal,
    });
  } catch (error) {
    if (controller.signal.aborted) {
      throw new Error(`API request timeout: ${url}`);
    }

    throw new Error(`API request failed: ${url} (${String(error)})`);
  } finally {
    globalThis.clearTimeout(timeoutId);
  }

  if (!response.ok) {
    throw new Error(`API request failed: ${url} (${response.status})`);
  }

  const data = (await response.json()) as unknown;
  return parse(data);
}

export function fetchServices(): Promise<ServicesApiResponse> {
  return getJson("/api/services", (data) => servicesApiResponseSchema.parse(data));
}

export function fetchScenes(): Promise<ScenesApiResponse> {
  return getJson("/api/scenes", (data) => scenesApiResponseSchema.parse(data));
}

export function fetchHotspots(): Promise<HotspotsApiResponse> {
  return getJson("/api/hotspots", (data) => hotspotsApiResponseSchema.parse(data));
}

export function fetchWorldContent(): Promise<WorldContentApiResponse> {
  return getJson("/api/world-content", (data) => worldContentApiResponseSchema.parse(data));
}
