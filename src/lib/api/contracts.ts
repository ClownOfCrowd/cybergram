import { z } from "zod";

export const serviceApiSchema = z.object({
  id: z.string(),
  title: z.string(),
  shortDescription: z.string(),
  category: z.string(),
  tags: z.array(z.string()),
  details: z.string(),
});

export const servicesApiResponseSchema = z.object({
  version: z.literal("v1"),
  generatedAt: z.string(),
  items: z.array(serviceApiSchema),
});

export const sceneApiSchema = z.object({
  id: z.string(),
  title: z.string(),
  heightVh: z.number(),
  zIndex: z.number(),
});

export const scenesApiResponseSchema = z.object({
  version: z.literal("v1"),
  generatedAt: z.string(),
  items: z.array(sceneApiSchema),
});

export const hotspotApiSchema = z.object({
  id: z.string(),
  sceneId: z.string(),
  serviceId: z.string(),
  x: z.number(),
  y: z.number(),
  width: z.number(),
  height: z.number(),
  label: z.string(),
});

export const hotspotsApiResponseSchema = z.object({
  version: z.literal("v1"),
  generatedAt: z.string(),
  items: z.array(hotspotApiSchema),
});

export type ServicesApiResponse = z.infer<typeof servicesApiResponseSchema>;
export type ScenesApiResponse = z.infer<typeof scenesApiResponseSchema>;
export type HotspotsApiResponse = z.infer<typeof hotspotsApiResponseSchema>;
