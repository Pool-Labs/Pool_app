import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { Theme } from "../theme";
import { StarRow } from "./StarRow";

// Review-quote card: card springs up, stars fill, quote rises word by word.
export const ReviewCard: React.FC<{
  theme: Theme;
  quote: string;
  author: string;
  source?: string;
  stars?: number;
  delay?: number;
  quoteSize?: number;
}> = ({ theme, quote, author, source, stars = 5, delay = 0, quoteSize = 54 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - delay, fps, config: { damping: 200 } });
  const words = quote.split(" ");

  return (
    <div
      style={{
        width: 900,
        backgroundColor: theme.card,
        borderRadius: 44,
        padding: "64px 64px 56px",
        boxShadow: "0 40px 90px rgba(0,0,0,0.35)",
        opacity: enter,
        translate: `0px ${interpolate(enter, [0, 1], [140, 0])}px`,
        display: "flex",
        flexDirection: "column",
        gap: 30,
      }}
    >
      {stars > 0 ? <StarRow delay={delay + 6} size={70} color={theme.accent} count={stars} /> : null}
      <div
        style={{
          fontFamily: theme.headingFont,
          fontSize: quoteSize,
          lineHeight: 1.22,
          color: theme.fg,
          fontWeight: 500,
        }}
      >
        <span style={{ color: theme.accent }}>“</span>
        {words.map((w, i) => (
          <span
            key={i}
            style={{
              opacity: interpolate(frame - delay - 14 - i * 1.4, [0, 6], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            {w}{" "}
          </span>
        ))}
        <span style={{ color: theme.accent }}>”</span>
      </div>
      <div
        style={{
          fontFamily: theme.bodyFont,
          fontSize: 36,
          fontWeight: 700,
          color: theme.muted,
          letterSpacing: 1,
          opacity: interpolate(frame - delay, [24, 34], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        — {author}
        {source ? <span style={{ fontWeight: 400 }}> · {source}</span> : null}
      </div>
    </div>
  );
};
