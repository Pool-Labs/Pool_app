import React from "react";
import { AbsoluteFill } from "remotion";

// Subtle "SAMPLE" mark: a faint diagonal word plus a small corner tag.
export const Watermark: React.FC<{ font: string; color?: string }> = ({
  font,
  color = "#ffffff",
}) => {
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "difference" }}>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontFamily: font,
            fontSize: 260,
            fontWeight: 800,
            letterSpacing: 30,
            color,
            opacity: 0.06,
            rotate: "-28deg",
            whiteSpace: "nowrap",
          }}
        >
          SAMPLE
        </div>
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: 64,
          right: 64,
          fontFamily: font,
          fontSize: 26,
          fontWeight: 700,
          letterSpacing: 6,
          color,
          opacity: 0.55,
          border: `2px solid ${color}`,
          borderRadius: 999,
          padding: "8px 22px",
        }}
      >
        SAMPLE
      </div>
    </AbsoluteFill>
  );
};
