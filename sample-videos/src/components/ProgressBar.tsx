import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

// Thin top progress bar, a common retention cue in Reels/TikTok edits.
export const ProgressBar: React.FC<{ color: string }> = ({ color }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        height: 10,
        backgroundColor: color,
        width: `${interpolate(frame, [0, durationInFrames - 1], [0, 100], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}%`,
      }}
    />
  );
};
