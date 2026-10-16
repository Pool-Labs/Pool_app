import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// Generic spring entrance (fade + directional slide) for any block.
export const Reveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  from?: "bottom" | "left" | "right" | "top" | "scale";
  distance?: number;
  bouncy?: boolean;
  style?: React.CSSProperties;
}> = ({ children, delay = 0, from = "bottom", distance = 90, bouncy = false, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({
    frame: frame - delay,
    fps,
    config: bouncy ? { damping: 12, mass: 0.7 } : { damping: 200 },
  });
  const d = interpolate(s, [0, 1], [distance, 0]);
  const translate =
    from === "bottom"
      ? `0px ${d}px`
      : from === "top"
        ? `0px ${-d}px`
        : from === "left"
          ? `${-d}px 0px`
          : from === "right"
            ? `${d}px 0px`
            : undefined;
  return (
    <div
      style={{
        opacity: interpolate(s, [0, 0.5], [0, 1], { extrapolateRight: "clamp" }),
        translate,
        scale: from === "scale" ? String(interpolate(s, [0, 1], [0.6, 1])) : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
