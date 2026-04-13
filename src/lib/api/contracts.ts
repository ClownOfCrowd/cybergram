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

export type ServicesApiResponse = z.infer<typeof servicesApiResponseSchema>;
export type ScenesApiResponse = z.infer<typeof scenesApiResponseSchema>;
