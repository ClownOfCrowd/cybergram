import { NextResponse } from "next/server";

import { worldHotspots } from "@/data/world/hotspots";
import {
  hotspotsApiResponseSchema,
  type HotspotsApiResponse,
} from "@/lib/api/contracts";

export async function GET() {
  const payload: HotspotsApiResponse = {
    version: "v1",
    generatedAt: new Date().toISOString(),
    items: worldHotspots,
  };

  const parsed = hotspotsApiResponseSchema.parse(payload);

  return NextResponse.json(parsed, {
    headers: {
      "Cache-Control": "public, max-age=30, stale-while-revalidate=300",
    },
  });
}
