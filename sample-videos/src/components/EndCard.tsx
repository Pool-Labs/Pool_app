import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { Theme } from "../theme";

// CTA end card: logo settles, headline rises, button breathes.
export const EndCard: React.FC<{
  theme: Theme;
  logo?: string;
  logoWidth?: number;
  logoFilter?: string;
  brandName?: string;
  headline: string;
  cta: string;
  lines: string[];
  background?: React.ReactNode;
  buttonText?: string;
}> = ({
  theme,
  logo,
  logoWidth = 560,
  logoFilter,
  brandName,
  headline,
  cta,
  lines,
  background,
  buttonText,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = spring({ frame, fps, config: { damping: 200 } });
  const b = spring({ frame: frame - 8, fps, config: { damping: 200 } });
  const c = spring({ frame: frame - 16, fps, config: { damping: 12, mass: 0.7 } });
  const pulse = 1 + 0.035 * Math.sin((frame / fps) * Math.PI * 2 * 1.1);

  return (
    <AbsoluteFill style={{ backgroundColor: theme.bg }}>
      {background}
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          padding: "180px 90px 380px",
          gap: 54,
          textAlign: "center",
        }}
      >
        {logo ? (
          <Img
            src={staticFile(logo)}
            style={{
              width: logoWidth,
              maxHeight: 300,
              objectFit: "contain",
              filter: logoFilter,
              opacity: a,
              scale: String(interpolate(a, [0, 1], [0.85, 1])),
            }}
          />
        ) : null}
        {brandName ? (
          <div
            style={{
              fontFamily: theme.headingFont,
              fontSize: 72,
              color: theme.fg,
              opacity: a,
              letterSpacing: 2,
            }}
          >
            {brandName}
          </div>
        ) : null}
        <div
          style={{
            fontFamily: theme.headingFont,
            fontSize: 92,
            lineHeight: 1.06,
            fontWeight: 700,
            color: theme.fg,
            opacity: b,
            translate: `0px ${interpolate(b, [0, 1], [60, 0])}px`,
          }}
        >
          {headline}
        </div>
        <div
          style={{
            fontFamily: theme.bodyFont,
            fontSize: 48,
            fontWeight: 800,
            color: buttonText ?? theme.bg,
            backgroundColor: theme.accent,
            padding: "30px 64px",
            borderRadius: 999,
            letterSpacing: 1,
            scale: String(interpolate(c, [0, 1], [0.4, 1]) * pulse),
            opacity: interpolate(c, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
            boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
          }}
        >
          {cta}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            opacity: interpolate(frame, [22, 34], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {lines.map((l) => (
            <div
              key={l}
              style={{
                fontFamily: theme.bodyFont,
                fontSize: 40,
                fontWeight: 600,
                color: theme.muted,
              }}
            >
              {l}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
