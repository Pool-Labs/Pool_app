import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

type Props = {
  text: string;
  font: string;
  size: number;
  color: string;
  // word indices drawn on an accent "marker" block
  highlight?: number[];
  highlightColor?: string;
  highlightText?: string;
  delay?: number;
  stagger?: number;
  weight?: number;
  align?: "left" | "center";
  lineHeight?: number;
  uppercase?: boolean;
  italic?: boolean;
  letterSpacing?: number;
  // "pop" = scale punch (hooks), "rise" = soft slide-up (premium)
  mode?: "pop" | "rise";
  shadow?: boolean;
  style?: React.CSSProperties;
};

// Word-by-word kinetic typography driven by spring().
export const KineticText: React.FC<Props> = ({
  text,
  font,
  size,
  color,
  highlight = [],
  highlightColor = "#ffffff",
  highlightText = "#000000",
  delay = 0,
  stagger = 3,
  weight = 800,
  align = "center",
  lineHeight = 1.08,
  uppercase = false,
  italic = false,
  letterSpacing = 0,
  mode = "pop",
  shadow = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: align === "center" ? "center" : "flex-start",
        columnGap: size * 0.26,
        rowGap: size * 0.12,
        fontFamily: font,
        fontSize: size,
        fontWeight: weight,
        fontStyle: italic ? "italic" : "normal",
        lineHeight,
        letterSpacing,
        textTransform: uppercase ? "uppercase" : "none",
        color,
        textShadow: shadow ? "0 6px 30px rgba(0,0,0,0.45)" : undefined,
        ...style,
      }}
    >
      {words.map((w, i) => {
        const s = spring({
          frame: frame - delay - i * stagger,
          fps,
          config: mode === "pop" ? { damping: 12, stiffness: 180, mass: 0.6 } : { damping: 200 },
        });
        const isHi = highlight.includes(i);
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: interpolate(s, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
              scale: mode === "pop" ? String(interpolate(s, [0, 1], [1.6, 1])) : undefined,
              translate:
                mode === "rise" ? `0px ${interpolate(s, [0, 1], [size * 0.45, 0])}px` : undefined,
              filter: mode === "rise" ? `blur(${interpolate(s, [0, 1], [10, 0])}px)` : undefined,
              backgroundColor: isHi ? highlightColor : undefined,
              color: isHi ? highlightText : undefined,
              padding: isHi ? `0 ${size * 0.14}px` : undefined,
              borderRadius: isHi ? size * 0.12 : undefined,
              textShadow: isHi ? "none" : undefined,
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};
