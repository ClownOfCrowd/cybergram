import { z } from "zod";

export const serviceSchema = z.object({
  id: z.string(),
  title: z.string(),
  shortDescription: z.string(),
  category: z.string(),
  tags: z.array(z.string()),
  details: z.string(),
});

export const servicesSchema = z.array(serviceSchema);

export type ServiceDto = z.infer<typeof serviceSchema>;
