import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type Props = {
  src: string;
  zoomFrom?: number;
  zoomTo?: number;
  panX?: [number, number];
  panY?: [number, number];
  objectPosition?: string;
  // 0..1 strength of the bottom-up dark gradient used for text legibility
  shade?: number;
  shadeColor?: string;
  blur?: number;
};

// Full-bleed photo with a slow push/pan so stills never sit dead on screen.
export const KenBurns: React.FC<Props> = ({
  src,
  zoomFrom = 1.06,
  zoomTo = 1.18,
  panX = [0, 0],
  panY = [0, 0],
  objectPosition = "center",
  shade = 0.55,
  shadeColor = "0,0,0",
  blur = 0,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const opts = {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 0, 0.67, 1),
  } as const;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#000" }}>
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition,
          filter: blur ? `blur(${blur}px)` : undefined,
          scale: interpolate(frame, [0, durationInFrames], [zoomFrom, zoomTo], opts),
          translate: `${interpolate(frame, [0, durationInFrames], panX, opts)}px ${interpolate(
            frame,
            [0, durationInFrames],
            panY,
            opts,
          )}px`,
        }}
      />
      {shade > 0 ? (
        <AbsoluteFill
          style={{
            background: `linear-gradient(180deg, rgba(${shadeColor},${shade * 0.55}) 0%, rgba(${shadeColor},0) 30%, rgba(${shadeColor},0) 45%, rgba(${shadeColor},${shade}) 100%)`,
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};
