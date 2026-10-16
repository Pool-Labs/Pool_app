import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// Big countdown numeral ("3", "2", "1") with a ring that draws on.
export const CountdownBadge: React.FC<{
  n: number;
  font: string;
  color: string;
  ring: string;
  size?: number;
}> = ({ n, font, color, ring, size = 230 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 11, stiffness: 170, mass: 0.6 } });
  const r = size / 2 - 10;
  const c = 2 * Math.PI * r;
  const draw = interpolate(frame, [0, 0.7 * fps], [c, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        width: size,
        height: size,
        position: "relative",
        scale: String(interpolate(s, [0, 1], [0.2, 1])),
        rotate: `${interpolate(s, [0, 1], [-25, 0])}deg`,
      }}
    >
      <svg width={size} height={size} style={{ position: "absolute", rotate: "-90deg" }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={ring}
          strokeWidth={12}
          strokeDasharray={c}
          strokeDashoffset={draw}
          strokeLinecap="round"
        />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: font,
          fontWeight: 900,
          fontSize: size * 0.62,
          color,
          lineHeight: 1,
        }}
      >
        {n}
      </div>
    </div>
  );
};
