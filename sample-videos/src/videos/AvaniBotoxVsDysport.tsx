import React from "react";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CountdownBadge } from "../components/CountdownBadge";
import { EndCard } from "../components/EndCard";
import { Eyebrow, Frame, Safe } from "../components/Frame";
import { KenBurns } from "../components/KenBurns";
import { KineticText } from "../components/KineticText";
import { PriceMenu } from "../components/PriceMenu";
import { Reveal } from "../components/Reveal";
import { ReviewCard } from "../components/ReviewCard";
import { manrope, montserrat, playfair } from "../fonts";
import type { Theme } from "../theme";

// All copy and prices below are taken verbatim / directly from avanidermspa.com
// (see research/avani.json for the source URL of each fact).

export const avaniDark: Theme = {
  bg: "#1c3416",
  fg: "#ffffff",
  accent: "#dba14f",
  accent2: "#e8ba79",
  muted: "#d9cdb8",
  card: "#1c3416",
  headingFont: playfair,
  bodyFont: manrope,
};

export const avaniLight: Theme = {
  ...avaniDark,
  bg: "#fbf7f0",
  fg: "#1b1b1b",
  muted: "#6d6355",
  card: "#fbf7f0",
};

const T = 12; // transition length in frames

const SideBySide: React.FC<{
  n: number;
  title: string;
  botox: string;
  dysport: string;
  image: string;
  objectPosition?: string;
}> = ({ n, title, botox, dysport, image, objectPosition }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const col = (label: string, body: string, delay: number, dir: number) => {
    const s = spring({ frame: frame - delay, fps, config: { damping: 15, mass: 0.7 } });
    return (
      <div
        style={{
          flex: 1,
          backgroundColor: label === "BOTOX®" ? "#fbf7f0" : "#dba14f",
          borderRadius: 36,
          padding: "40px 34px",
          display: "flex",
          flexDirection: "column",
          gap: 18,
          textAlign: "left",
          boxShadow: "0 30px 70px rgba(0,0,0,0.35)",
          opacity: interpolate(s, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
          translate: `${interpolate(s, [0, 1], [dir * 300, 0])}px 0px`,
          rotate: `${interpolate(s, [0, 1], [dir * 6, 0])}deg`,
        }}
      >
        <div
          style={{
            fontFamily: montserrat,
            fontWeight: 900,
            fontSize: 44,
            letterSpacing: 2,
            color: "#1c3416",
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontFamily: manrope,
            fontWeight: 700,
            fontSize: 40,
            lineHeight: 1.22,
            color: "#1b1b1b",
          }}
        >
          {body}
        </div>
      </div>
    );
  };

  return (
    <AbsoluteFill>
      <KenBurns src={image} objectPosition={objectPosition} shade={0.85} shadeColor="12,24,10" />
      <AbsoluteFill style={{ backgroundColor: "rgba(16,30,13,0.45)" }} />
      <Safe gap={46}>
        <CountdownBadge n={n} font={montserrat} color="#ffffff" ring="#dba14f" size={200} />
        <KineticText
          text={title}
          font={montserrat}
          size={84}
          weight={900}
          color="#ffffff"
          uppercase
          delay={4}
          stagger={3}
        />
        <div style={{ display: "flex", gap: 26, width: "100%" }}>
          {col("BOTOX®", botox, 10, -1)}
          {col("DYSPORT®", dysport, 16, 1)}
        </div>
      </Safe>
    </AbsoluteFill>
  );
};

const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <KenBurns
        src="avani/treatment-injection-hero.jpg"
        objectPosition="38% center"
        zoomFrom={1.25}
        zoomTo={1.1}
        shade={0.9}
      />
      <Safe gap={24}>
        <KineticText
          text="BOTOX"
          font={montserrat}
          size={190}
          weight={900}
          color="#ffffff"
          stagger={0}
        />
        <div
          style={{
            fontFamily: playfair,
            fontStyle: "italic",
            fontSize: 110,
            color: "#dba14f",
            opacity: interpolate(frame, [4, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            scale: String(interpolate(frame, [4, 10], [2.2, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })),
          }}
        >
          vs
        </div>
        <KineticText
          text="DYSPORT"
          font={montserrat}
          size={190}
          weight={900}
          color="#ffffff"
          delay={8}
          stagger={0}
        />
        <div style={{ height: 30 }} />
        <KineticText
          text="explained in 25 seconds"
          font={manrope}
          size={58}
          weight={800}
          color="#1c3416"
          highlight={[0, 1, 2, 3]}
          highlightColor="#dba14f"
          highlightText="#1c3416"
          delay={14}
          stagger={2}
          style={{ columnGap: 0 }}
        />
      </Safe>
    </AbsoluteFill>
  );
};

const SameGoal: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#dba14f" }}>
    <Safe gap={50}>
      <Eyebrow font={manrope} color="#1c3416">
        First, the similarity
      </Eyebrow>
      <KineticText
        text="Both are botulinum toxin — the same neuromodulator."
        font={playfair}
        size={96}
        weight={700}
        color="#1c3416"
        shadow={false}
        mode="rise"
        stagger={2}
        highlight={[6]}
        highlightColor="#1c3416"
        highlightText="#dba14f"
      />
      <Reveal delay={18}>
        <div style={{ fontFamily: manrope, fontSize: 46, fontWeight: 700, color: "#1c3416" }}>
          Both last 3–4 months.
        </div>
      </Reveal>
    </Safe>
  </AbsoluteFill>
);

const Pricing: React.FC = () => (
  <AbsoluteFill>
    <KenBurns src="avani/interior-4-reception-desk.jpg" objectPosition="50% center" shade={0.9} blur={6} />
    <AbsoluteFill style={{ backgroundColor: "rgba(16,30,13,0.55)" }} />
    <Safe gap={44}>
      <CountdownBadge n={1} font={montserrat} color="#ffffff" ring="#dba14f" size={180} />
      <PriceMenu
        theme={avaniLight}
        title="Avani price menu"
        delay={4}
        rows={[
          { name: "BOTOX® Cosmetic", price: "$13.75", note: "per unit" },
          { name: "Dysport®", price: "$5.50", note: "per unit" },
        ]}
        footnote="“There is no universal amount” of units — your injector doses for your face."
      />
    </Safe>
  </AbsoluteFill>
);

const Review: React.FC = () => (
  <AbsoluteFill>
    <KenBurns src="avani/treatment-injection-provider.jpg" objectPosition="center 30%" shade={0.6} blur={4} />
    <AbsoluteFill style={{ backgroundColor: "rgba(16,30,13,0.5)" }} />
    <Safe>
      <ReviewCard
        theme={avaniLight}
        quote="My Botox treatment from Julie on my forehead and crow's feet was nearly painless and such a pleasant experience."
        author="J.C."
        source="Avani patient review"
        quoteSize={58}
      />
    </Safe>
  </AbsoluteFill>
);

const Proof: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#1c3416" }}>
    <Safe gap={30}>
      <Reveal from="scale" bouncy>
        <div style={{ fontFamily: montserrat, fontWeight: 900, fontSize: 240, color: "#dba14f", lineHeight: 1 }}>
          TOP 1%
        </div>
      </Reveal>
      <KineticText
        text="of Botox and Dysport practices nationally"
        font={playfair}
        size={72}
        weight={500}
        color="#ffffff"
        mode="rise"
        delay={8}
        stagger={2}
      />
    </Safe>
  </AbsoluteFill>
);

export const AvaniBotoxVsDysport: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <Frame bg="#1c3416" accent="#dba14f" font={montserrat}>
      <TransitionSeries>
        <TransitionSeries.Sequence name="Hook" durationInFrames={60} premountFor={fps}>
          <Hook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="Same goal" durationInFrames={100} premountFor={fps}>
          <SameGoal />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="3 - Spread" durationInFrames={130} premountFor={fps}>
          <SideBySide
            n={3}
            title="Where it works"
            botox="Smaller, highly targeted areas"
            dysport="Spreads more easily — larger areas like the forehead & frown lines"
            image="avani/treatment-injection-provider.jpg"
            objectPosition="center 25%"
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="2 - Speed" durationInFrames={105} premountFor={fps}>
          <SideBySide
            n={2}
            title="How fast"
            botox="Results in as little as 3 to 4 days"
            dysport="Smoother within 2 to 3 days"
            image="avani/treatment-injector-mirror.jpg"
            objectPosition="center 20%"
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="1 - Price" durationInFrames={130} premountFor={fps}>
          <Pricing />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="Review" durationInFrames={135} premountFor={fps}>
          <Review />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="Proof" durationInFrames={75} premountFor={fps}>
          <Proof />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={springTiming({ config: { damping: 200 }, durationInFrames: 15 })} />
        <TransitionSeries.Sequence name="CTA" durationInFrames={105} premountFor={fps}>
          <EndCard
            theme={avaniLight}
            logo="avani/logo.png"
            headline="Not sure which is right for you?"
            cta="Book Online"
            buttonText="#1c3416"
            lines={["(314) 991-5438", "avanidermspa.com", "Frontenac · Des Peres · Chesterfield"]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </Frame>
  );
};

// 840 frames of scenes minus 87 frames of transition overlap = 753 frames ≈ 25.1s
export const AVANI_BOTOX_DURATION = 753;
