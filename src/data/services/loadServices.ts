import rawServices from "@/data/services/services.json";
import { servicesSchema } from "@/data/services/schema";
import type { ServiceDefinition } from "@/engine/scene/types";

const parsed = servicesSchema.parse(rawServices);

export const services: ServiceDefinition[] = parsed;

export const serviceMap = new Map(services.map((service) => [service.id, service]));
