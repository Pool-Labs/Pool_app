import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { Theme } from "../theme";

// Count-up stat. Value is always a real figure from the business's site.
export const StatCounter: React.FC<{
  theme: Theme;
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  delay?: number;
  size?: number;
  color?: string;
  labelColor?: string;
  commas?: boolean;
  numberFont?: string;
  numberWeight?: number;
}> = ({
  theme,
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  label,
  delay = 0,
  size = 220,
  color,
  labelColor,
  commas = true,
  numberFont,
  numberWeight = 800,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n = interpolate(frame - delay, [0, 1.1 * fps], [0, value], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const pop = spring({ frame: frame - delay, fps, config: { damping: 14, mass: 0.7 } });
  const shown = commas
    ? n.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })
    : n.toFixed(decimals);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        scale: String(interpolate(pop, [0, 1], [0.6, 1])),
        opacity: interpolate(pop, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
      }}
    >
      <div
        style={{
          fontFamily: numberFont ?? theme.headingFont,
          fontSize: size,
          fontWeight: numberWeight,
          lineHeight: 1,
          color: color ?? theme.accent,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {prefix}
        {shown}
        {suffix}
      </div>
      <div
        style={{
          marginTop: 18,
          fontFamily: theme.bodyFont,
          fontSize: 46,
          fontWeight: 600,
          textAlign: "center",
          color: labelColor ?? theme.fg,
          maxWidth: 860,
          lineHeight: 1.2,
        }}
      >
        {label}
      </div>
    </div>
  );
};
