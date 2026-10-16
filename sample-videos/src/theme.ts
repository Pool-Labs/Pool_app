export type Theme = {
  bg: string;
  fg: string;
  accent: string;
  accent2: string;
  muted: string;
  card: string;
  headingFont: string;
  bodyFont: string;
};

// Vertical short-form canvas + platform UI safe area (TikTok/Reels overlays
// cover roughly the bottom 320px and the right-hand action rail).
export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
} as const;

export const SAFE = {
  top: 180,
  bottom: 360,
  side: 90,
} as const;
