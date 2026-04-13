import {
  scenesApiResponseSchema,
  servicesApiResponseSchema,
  type ScenesApiResponse,
  type ServicesApiResponse,
} from "@/lib/api/contracts";

async function getJson<T>(url: string, parse: (data: unknown) => T): Promise<T> {
  const response = await fetch(url, {
    method: "GET",
    cache: "no-store",
  });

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
