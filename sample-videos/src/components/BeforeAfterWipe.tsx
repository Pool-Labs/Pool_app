import React from "react";
import { Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

type Props = {
  before: string;
  after: string;
  beforeLabel: string;
  afterLabel: string;
  font: string;
  accent: string;
  width: number;
  height: number;
  beforePosition?: string;
  afterPosition?: string;
  radius?: number;
  // divider keyframes (1 = all "before" visible, 0 = all "after"), spread evenly over the scene
  stops?: number[];
  style?: React.CSSProperties;
};

// Before/after wipe slider: the divider sweeps across, teases back, then reveals.
export const BeforeAfterWipe: React.FC<Props> = ({
  before,
  after,
  beforeLabel,
  afterLabel,
  font,
  accent,
  width,
  height,
  beforePosition = "center",
  afterPosition = "center",
  radius = 0,
  stops = [1, 1, 0.3, 0.62, 0],
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const input = stops.map((_, i) => (i / (stops.length - 1)) * (durationInFrames - 6));
  const p = interpolate(frame, input, stops, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.65, 0, 0.35, 1),
  });
  const x = p * width;
  const zoom = String(interpolate(frame, [0, durationInFrames], [1.02, 1.08]));
  const handleVisible = p > 0.005 && p < 0.995 ? 1 : 0;
  const knob = Math.min(120, height * 0.18);

  const img = (pos: string): React.CSSProperties => ({
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: pos,
    scale: zoom,
  });

  const label = (text: string, side: "left" | "right", visible: number) => (
    <div
      style={{
        position: "absolute",
        top: 28,
        [side]: 28,
        fontFamily: font,
        fontSize: 34,
        fontWeight: 800,
        letterSpacing: 5,
        color: "#fff",
        backgroundColor: "rgba(0,0,0,0.62)",
        padding: "12px 24px",
        borderRadius: 12,
        opacity: visible,
      }}
    >
      {text}
    </div>
  );

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        overflow: "hidden",
        borderRadius: radius,
        backgroundColor: "#000",
        ...style,
      }}
    >
      <Img src={staticFile(after)} style={img(afterPosition)} />
      <div style={{ position: "absolute", inset: 0, clipPath: `inset(0px ${width - x}px 0px 0px)` }}>
        <Img src={staticFile(before)} style={img(beforePosition)} />
      </div>
      {label(beforeLabel, "left", interpolate(p, [0.2, 0.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))}
      {label(afterLabel, "right", interpolate(p, [0.6, 0.8], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: x - 3,
          width: 6,
          backgroundColor: "#fff",
          boxShadow: "0 0 24px rgba(0,0,0,0.5)",
          opacity: handleVisible,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: height / 2 - knob / 2,
          left: x - knob / 2,
          width: knob,
          height: knob,
          borderRadius: knob / 2,
          backgroundColor: "#fff",
          border: `5px solid ${accent}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: font,
          fontSize: knob * 0.36,
          fontWeight: 900,
          color: accent,
          boxShadow: "0 10px 40px rgba(0,0,0,0.45)",
          opacity: handleVisible,
        }}
      >
        ‹ ›
      </div>
    </div>
  );
};
