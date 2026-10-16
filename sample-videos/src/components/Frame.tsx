import React from "react";
import { AbsoluteFill } from "remotion";
import { ProgressBar } from "./ProgressBar";
import { Watermark } from "./Watermark";

// Wraps every video: content + top progress bar + SAMPLE watermark.
export const Frame: React.FC<{
  children: React.ReactNode;
  bg: string;
  accent: string;
  font: string;
  watermarkColor?: string;
}> = ({ children, bg, accent, font, watermarkColor }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: bg }}>
      {children}
      <ProgressBar color={accent} />
      <Watermark font={font} color={watermarkColor} />
    </AbsoluteFill>
  );
};

// Absolute layer that centers content inside the platform safe area.
export const Safe: React.FC<{
  children: React.ReactNode;
  justify?: React.CSSProperties["justifyContent"];
  gap?: number;
  style?: React.CSSProperties;
}> = ({ children, justify = "center", gap = 40, style }) => (
  <AbsoluteFill
    style={{
      padding: "180px 90px 360px",
      justifyContent: justify,
      alignItems: "center",
      gap,
      textAlign: "center",
      ...style,
    }}
  >
    {children}
  </AbsoluteFill>
);

// Small uppercase eyebrow label.
export const Eyebrow: React.FC<{
  children: React.ReactNode;
  font: string;
  color: string;
  bg?: string;
  style?: React.CSSProperties;
}> = ({ children, font, color, bg, style }) => (
  <div
    style={{
      fontFamily: font,
      fontSize: 34,
      fontWeight: 800,
      letterSpacing: 8,
      textTransform: "uppercase",
      color,
      backgroundColor: bg,
      padding: bg ? "12px 26px" : undefined,
      borderRadius: bg ? 12 : undefined,
      ...style,
    }}
  >
    {children}
  </div>
);
