import type { CSSProperties } from "react";

import type { AtlasDescriptor, AtlasVariant } from "@/assets/atlas/cityAtlas";

interface SpriteProps {
  atlas: AtlasDescriptor;
  frame: string;
  className?: string;
  style?: CSSProperties;
  scale?: number;
  variant?: AtlasVariant;
}

export function Sprite({ atlas, frame, className, style, scale = 1, variant = "desktop" }: SpriteProps) {
  const resolvedFrame =
    variant === "mobile" && atlas.mobileFrameMap?.[frame] ? atlas.mobileFrameMap[frame] : frame;
  const meta = atlas.frames[resolvedFrame];

  if (!meta) {
    return null;
  }

  const spriteStyle: CSSProperties = {
    width: `${meta.w * scale}px`,
    height: `${meta.h * scale}px`,
    backgroundImage: `url(${atlas.src})`,
    backgroundRepeat: "no-repeat",
    backgroundSize: `${atlas.width * scale}px ${atlas.height * scale}px`,
    backgroundPosition: `${-meta.x * scale}px ${-meta.y * scale}px`,
    imageRendering: "pixelated",
    ...style,
  };

  return <span aria-hidden className={className} style={spriteStyle} />;
}
