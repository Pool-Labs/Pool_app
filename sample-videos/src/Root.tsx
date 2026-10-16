import React from "react";
import { Composition, Folder } from "remotion";
import { VIDEO } from "./theme";
import { AvaniBotoxVsDysport, AVANI_BOTOX_DURATION } from "./videos/AvaniBotoxVsDysport";
import { AvaniFlyToStLouis, AVANI_FLY_DURATION } from "./videos/AvaniFlyToStLouis";
import { GurleyNoOneWillKnow, GURLEY_DURATION } from "./videos/GurleyNoOneWillKnow";
import { MorgancoRenderingReveal, MORGANCO_DURATION } from "./videos/MorgancoRenderingReveal";
import { EnrichProjectReveal, ENRICH_DURATION } from "./videos/EnrichProjectReveal";

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="Samples">
      <Composition
        id="AvaniBotoxVsDysport"
        component={AvaniBotoxVsDysport}
        durationInFrames={AVANI_BOTOX_DURATION}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Composition
        id="AvaniFlyToStLouis"
        component={AvaniFlyToStLouis}
        durationInFrames={AVANI_FLY_DURATION}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Composition
        id="GurleyNoOneWillKnow"
        component={GurleyNoOneWillKnow}
        durationInFrames={GURLEY_DURATION}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Composition
        id="MorgancoRenderingReveal"
        component={MorgancoRenderingReveal}
        durationInFrames={MORGANCO_DURATION}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Composition
        id="EnrichProjectReveal"
        component={EnrichProjectReveal}
        durationInFrames={ENRICH_DURATION}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />
    </Folder>
  );
};
