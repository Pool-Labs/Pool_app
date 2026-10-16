import React from "react";
import { Star } from "@remotion/shapes";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// Five stars that pop in one after another.
export const StarRow: React.FC<{
  delay?: number;
  size?: number;
  color: string;
  count?: number;
}> = ({ delay = 0, size = 64, color, count = 5 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: "flex", gap: size * 0.22 }}>
      {new Array(count).fill(true).map((_, i) => {
        const s = spring({
          frame: frame - delay - i * 4,
          fps,
          config: { damping: 9, stiffness: 160, mass: 0.6 },
        });
        return (
          <div
            key={i}
            style={{
              scale: String(interpolate(s, [0, 1], [0, 1])),
              rotate: `${interpolate(s, [0, 1], [-90, 0])}deg`,
              display: "flex",
            }}
          >
            <Star
              points={5}
              innerRadius={size * 0.22}
              outerRadius={size * 0.5}
              cornerRadius={size * 0.04}
              fill={color}
            />
          </div>
        );
      })}
    </div>
  );
};
