import { NextResponse } from "next/server";

import { worldContent } from "@/data/world/content";
import {
  worldContentApiResponseSchema,
  type WorldContentApiResponse,
} from "@/lib/api/contracts";

export async function GET() {
  const payload: WorldContentApiResponse = {
    version: "v1",
    generatedAt: new Date().toISOString(),
    item: worldContent,
  };

  const parsed = worldContentApiResponseSchema.parse(payload);

  return NextResponse.json(parsed, {
    headers: {
      "Cache-Control": "public, max-age=30, stale-while-revalidate=300",
    },
  });
}
