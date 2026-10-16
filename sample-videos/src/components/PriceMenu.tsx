import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { Theme } from "../theme";

export type PriceRow = { name: string; price: string; note?: string };

// Price-menu reveal: rows slide in one by one, prices punch in after.
export const PriceMenu: React.FC<{
  theme: Theme;
  title: string;
  rows: PriceRow[];
  footnote?: string;
  delay?: number;
  stagger?: number;
}> = ({ theme, title, rows, footnote, delay = 0, stagger = 7 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const head = spring({ frame: frame - delay, fps, config: { damping: 200 } });

  return (
    <div
      style={{
        width: 920,
        backgroundColor: theme.card,
        borderRadius: 44,
        padding: "60px 60px 50px",
        boxShadow: "0 40px 90px rgba(0,0,0,0.35)",
        textAlign: "left",
        opacity: head,
        translate: `0px ${interpolate(head, [0, 1], [80, 0])}px`,
      }}
    >
      <div
        style={{
          fontFamily: theme.bodyFont,
          fontSize: 36,
          fontWeight: 800,
          letterSpacing: 8,
          color: theme.accent,
          textTransform: "uppercase",
          marginBottom: 26,
        }}
      >
        {title}
      </div>
      {rows.map((r, i) => {
        const s = spring({
          frame: frame - delay - 8 - i * stagger,
          fps,
          config: { damping: 200 },
        });
        const p = spring({
          frame: frame - delay - 14 - i * stagger,
          fps,
          config: { damping: 10, stiffness: 200, mass: 0.6 },
        });
        return (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 20,
              padding: "24px 0",
              borderTop: i === 0 ? undefined : `2px solid ${theme.muted}33`,
              opacity: s,
              translate: `${interpolate(s, [0, 1], [120, 0])}px 0px`,
            }}
          >
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: theme.headingFont,
                  fontSize: 56,
                  fontWeight: 700,
                  color: theme.fg,
                  lineHeight: 1.1,
                }}
              >
                {r.name}
              </div>
              {r.note ? (
                <div
                  style={{
                    fontFamily: theme.bodyFont,
                    fontSize: 32,
                    color: theme.muted,
                    marginTop: 6,
                  }}
                >
                  {r.note}
                </div>
              ) : null}
            </div>
            <div
              style={{
                fontFamily: theme.headingFont,
                fontSize: 64,
                fontWeight: 800,
                color: theme.accent,
                scale: String(interpolate(p, [0, 1], [0.3, 1])),
                opacity: interpolate(p, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
                whiteSpace: "nowrap",
              }}
            >
              {r.price}
            </div>
          </div>
        );
      })}
      {footnote ? (
        <div
          style={{
            fontFamily: theme.bodyFont,
            fontSize: 28,
            color: theme.muted,
            marginTop: 18,
            opacity: interpolate(frame - delay, [30, 40], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {footnote}
        </div>
      ) : null}
    </div>
  );
};
