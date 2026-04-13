import { NextResponse } from "next/server";

import { services } from "@/data/services/loadServices";
import {
  servicesApiResponseSchema,
  type ServicesApiResponse,
} from "@/lib/api/contracts";

export async function GET() {
  const payload: ServicesApiResponse = {
    version: "v1",
    generatedAt: new Date().toISOString(),
    items: services,
  };

  const parsed = servicesApiResponseSchema.parse(payload);

  return NextResponse.json(parsed, {
    headers: {
      "Cache-Control": "public, max-age=60, stale-while-revalidate=600",
    },
  });
}
