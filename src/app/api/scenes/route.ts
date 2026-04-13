import { NextResponse } from "next/server";

import { sceneRegistry } from "@/engine/scene/sceneRegistry";
import {
  scenesApiResponseSchema,
  type ScenesApiResponse,
} from "@/lib/api/contracts";

export async function GET() {
  const payload: ScenesApiResponse = {
    version: "v1",
    generatedAt: new Date().toISOString(),
    items: sceneRegistry.map((scene) => ({
      id: scene.id,
      title: scene.title,
      heightVh: scene.heightVh,
      zIndex: scene.zIndex,
    })),
  };

  const parsed = scenesApiResponseSchema.parse(payload);

  return NextResponse.json(parsed, {
    headers: {
      "Cache-Control": "public, max-age=30, stale-while-revalidate=300",
    },
  });
}
