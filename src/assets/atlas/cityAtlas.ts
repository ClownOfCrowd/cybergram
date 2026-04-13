export interface SpriteFrame {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface AtlasDescriptor {
  src: string;
  width: number;
  height: number;
  frames: Record<string, SpriteFrame>;
}

const CELL = 64;

export const cityAtlas: AtlasDescriptor = {
  src: "/assets/atlas/city-atlas.svg",
  width: 320,
  height: 320,
  frames: {
    window_day_work: { x: 0, y: 0, w: CELL, h: CELL },
    window_day_home: { x: 64, y: 0, w: CELL, h: CELL },
    window_day_party: { x: 128, y: 0, w: CELL, h: CELL },
    window_day_sport: { x: 192, y: 0, w: CELL, h: CELL },
    window_day_service: { x: 256, y: 0, w: CELL, h: CELL },

    window_night_neon: { x: 0, y: 64, w: CELL, h: CELL },
    window_night_tv: { x: 64, y: 64, w: CELL, h: CELL },
    window_night_security: { x: 128, y: 64, w: CELL, h: CELL },
    window_night_repair: { x: 192, y: 64, w: CELL, h: CELL },
    window_night_crime: { x: 256, y: 64, w: CELL, h: CELL },

    panel_base_a: { x: 0, y: 128, w: CELL, h: CELL },
    panel_base_b: { x: 64, y: 128, w: CELL, h: CELL },
    panel_base_c: { x: 128, y: 128, w: CELL, h: CELL },
    panel_base_d: { x: 192, y: 128, w: CELL, h: CELL },
    panel_base_e: { x: 256, y: 128, w: CELL, h: CELL },
  },
};
