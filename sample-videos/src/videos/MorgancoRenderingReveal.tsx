import React from "react";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BeforeAfterWipe } from "../components/BeforeAfterWipe";
import { EndCard } from "../components/EndCard";
import { Eyebrow, Frame, Safe } from "../components/Frame";
import { KenBurns } from "../components/KenBurns";
import { KineticText } from "../components/KineticText";
import { Reveal } from "../components/Reveal";
import { ReviewCard } from "../components/ReviewCard";
import { StatCounter } from "../components/StatCounter";
import { jost, montserrat } from "../fonts";
import type { Theme } from "../theme";

// Images: Morganco's "Frontenac Home Remodel & Expansion" project page, where the
// 3D renderings and the finished kitchen are published side by side.
// Copy/review/awards are verbatim from morgancousa.com (research/morganco.json).

const NAVY = "#08303f";
const GOLD = "#f9b85a";
const INK = "#040707";

const morganDark: Theme = {
  bg: NAVY,
  fg: "#ffffff",
  accent: GOLD,
  accent2: "#ffffff",
  muted: "#b7c6cc",
  card: NAVY,
  headingFont: jost,
  bodyFont: montserrat,
};

const morganLight: Theme = {
  ...morganDark,
  bg: "#f6f6f6",
  fg: "#1f1f1f",
  muted: "#5d6b70",
  card: "#ffffff",
};

const T = 8;

const BlurBg: React.FC<{ src: string; tint?: string }> = ({ src, tint = "rgba(8,48,63,0.78)" }) => (
  <AbsoluteFill>
    <KenBurns src={src} shade={0} blur={18} zoomFrom={1.2} zoomTo={1.3} />
    <AbsoluteFill style={{ backgroundColor: tint }} />
  </AbsoluteFill>
);

const Hook: React.FC = () => (
  <AbsoluteFill>
    <KenBurns src="morganco/kitchen-finished-island.jpg" objectPosition="45% center" zoomFrom={1.3} zoomTo={1.1} shade={0.9} />
    <Safe gap={18}>
      <KineticText text="3D RENDERING" font={montserrat} size={112} weight={900} color="#ffffff" stagger={2} />
      <KineticText text="→" font={montserrat} size={120} weight={900} color={GOLD} delay={5} stagger={0} />
      <KineticText
        text="REAL KITCHEN"
        font={montserrat}
        size={112}
        weight={900}
        color={INK}
        highlight={[0, 1]}
        highlightColor={GOLD}
        highlightText={INK}
        delay={8}
        stagger={2}
        style={{ columnGap: 0 }}
      />
      <Reveal delay={14}>
        <div style={{ fontFamily: montserrat, fontSize: 46, fontWeight: 700, color: "#ffffff", marginTop: 24 }}>
          Wait for the slider…
        </div>
      </Reveal>
    </Safe>
  </AbsoluteFill>
);

const SiteCopy: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: NAVY }}>
    <Safe gap={40}>
      <Eyebrow font={montserrat} color={GOLD}>
        Morganco Design Build
      </Eyebrow>
      <KineticText
        text="We create a 3-D rendering for your kitchen project, so you can envision your dream kitchen."
        font={jost}
        size={84}
        weight={500}
        color="#ffffff"
        mode="rise"
        stagger={2}
        highlight={[3, 4]}
        highlightColor={GOLD}
        highlightText={INK}
      />
    </Safe>
  </AbsoluteFill>
);

const RenderingCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 15, mass: 0.8 } });
  return (
    <AbsoluteFill>
      <BlurBg src="morganco/kitchen-rendering-island.png" />
      <Safe gap={44}>
        <Eyebrow font={montserrat} color={INK} bg={GOLD}>
          The 3D rendering
        </Eyebrow>
        <div
          style={{
            width: 960,
            height: 654,
            borderRadius: 28,
            overflow: "hidden",
            boxShadow: "0 40px 90px rgba(0,0,0,0.45)",
            scale: String(interpolate(s, [0, 1], [0.7, 1])),
            rotate: `${interpolate(s, [0, 1], [-6, 0])}deg`,
            opacity: interpolate(s, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          <Img
            src={staticFile("morganco/kitchen-rendering-island.png")}
            style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(interpolate(frame, [0, 60], [1, 1.08])) }}
          />
        </div>
        <KineticText
          text="You'll see everything before we build."
          font={jost}
          size={64}
          weight={500}
          color="#ffffff"
          mode="rise"
          delay={10}
          stagger={2}
        />
      </Safe>
    </AbsoluteFill>
  );
};

const WipeScene: React.FC<{
  before: string;
  after: string;
  bg: string;
  title: string;
  stops?: number[];
}> = ({ before, after, bg, title, stops }) => (
  <AbsoluteFill>
    <BlurBg src={bg} />
    <Safe gap={50}>
      <KineticText text={title} font={jost} size={70} weight={600} color="#ffffff" mode="rise" stagger={2} />
      <Reveal from="scale">
        <BeforeAfterWipe
          before={before}
          after={after}
          beforeLabel="3D RENDERING"
          afterLabel="FINISHED"
          font={montserrat}
          accent={NAVY}
          width={960}
          height={760}
          radius={28}
          stops={stops}
          style={{ boxShadow: "0 40px 90px rgba(0,0,0,0.45)" }}
        />
      </Reveal>
    </Safe>
  </AbsoluteFill>
);

const ClientChoice: React.FC = () => (
  <AbsoluteFill>
    <KenBurns src="morganco/kitchen-finished-range-closeup.jpg" objectPosition="40% center" zoomFrom={1.1} zoomTo={1.22} shade={0.95} />
    <Safe justify="flex-end" gap={28}>
      <Eyebrow font={montserrat} color={INK} bg={GOLD}>
        Plot twist
      </Eyebrow>
      <KineticText
        text="Once the client saw these images they decided to move forward with all green cabinetry, instead of the two-tone look."
        font={jost}
        size={66}
        weight={500}
        color="#ffffff"
        mode="rise"
        stagger={1}
        highlight={[12, 13]}
        highlightColor={GOLD}
        highlightText={INK}
      />
    </Safe>
  </AbsoluteFill>
);

const Process: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const steps = ["Estimate", "Design", "Build", "Completion"];
  return (
    <AbsoluteFill style={{ backgroundColor: "#f6f6f6" }}>
      <Safe gap={30} style={{ alignItems: "stretch" }}>
        <Eyebrow font={montserrat} color={NAVY} style={{ textAlign: "center" }}>
          The design | build process
        </Eyebrow>
        {steps.map((step, i) => {
          const s = spring({ frame: frame - 4 - i * 6, fps, config: { damping: 14, mass: 0.7 } });
          return (
            <div
              key={step}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 34,
                backgroundColor: i === 1 ? NAVY : "#ffffff",
                borderRadius: 26,
                padding: "30px 40px",
                boxShadow: "0 16px 40px rgba(8,48,63,0.14)",
                opacity: interpolate(s, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
                translate: `${interpolate(s, [0, 1], [-260, 0])}px 0px`,
              }}
            >
              <div
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: 48,
                  backgroundColor: GOLD,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: montserrat,
                  fontWeight: 900,
                  fontSize: 50,
                  color: INK,
                }}
              >
                {i + 1}
              </div>
              <div style={{ fontFamily: jost, fontWeight: 600, fontSize: 70, color: i === 1 ? "#ffffff" : NAVY }}>
                {step}
                {i === 1 ? (
                  <span style={{ fontSize: 38, fontWeight: 400, color: GOLD }}> · 3-D renderings</span>
                ) : null}
              </div>
            </div>
          );
        })}
      </Safe>
    </AbsoluteFill>
  );
};

const Review: React.FC = () => (
  <AbsoluteFill>
    <BlurBg src="morganco/kitchen-finished-beverage-wall.jpg" tint="rgba(8,48,63,0.6)" />
    <Safe>
      <ReviewCard
        theme={morganLight}
        quote="We were able to see the design in a realistic rendering before we started!"
        author="Sara F."
        source="Yelp"
        quoteSize={64}
      />
    </Safe>
  </AbsoluteFill>
);

const Proof: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: NAVY }}>
    <Safe gap={44}>
      <StatCounter theme={morganDark} value={15} suffix="+" label="years in business" size={280} numberFont={montserrat} numberWeight={900} />
      <Reveal delay={12}>
        <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
          <Img src={staticFile("morganco/top-rated-badge.png")} style={{ width: 170, height: 170 }} />
          <div style={{ fontFamily: montserrat, fontSize: 42, fontWeight: 800, color: "#ffffff", textAlign: "left", lineHeight: 1.2 }}>
            STL Magazine A-List
            <br />
            <span style={{ color: GOLD }}>Kitchen & Bath winner</span>
          </div>
        </div>
      </Reveal>
    </Safe>
  </AbsoluteFill>
);

export const MorgancoRenderingReveal: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <Frame bg={NAVY} accent={GOLD} font={montserrat}>
      <TransitionSeries>
        <TransitionSeries.Sequence name="Hook" durationInFrames={40} premountFor={fps}>
          <Hook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="Site copy" durationInFrames={54} premountFor={fps}>
          <SiteCopy />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="Rendering card" durationInFrames={50} premountFor={fps}>
          <RenderingCard />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="Wipe - island" durationInFrames={120} premountFor={fps}>
          <WipeScene
            before="morganco/kitchen-rendering-island.png"
            after="morganco/kitchen-finished-island.jpg"
            bg="morganco/kitchen-finished-island.jpg"
            title="Notice how realistic the renderings are compared to the final product."
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="Wipe - range" durationInFrames={75} premountFor={fps}>
          <WipeScene
            before="morganco/kitchen-rendering-range.png"
            after="morganco/kitchen-finished-range.jpg"
            bg="morganco/kitchen-finished-range.jpg"
            title="Same kitchen. Different angle."
            stops={[1, 0.5, 0]}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="Client choice" durationInFrames={60} premountFor={fps}>
          <ClientChoice />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="Process" durationInFrames={54} premountFor={fps}>
          <Process />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="Review" durationInFrames={72} premountFor={fps}>
          <Review />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="Proof" durationInFrames={48} premountFor={fps}>
          <Proof />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={springTiming({ config: { damping: 200 }, durationInFrames: 10 })} />
        <TransitionSeries.Sequence name="CTA" durationInFrames={84} premountFor={fps}>
          <EndCard
            theme={{ ...morganDark, bg: INK }}
            logo="morganco/logo.png"
            logoWidth={820}
            headline="Building is our craft. Design is our passion."
            cta="Schedule Your Free Estimate"
            buttonText={INK}
            lines={["(636) 373-3790", "morgancousa.com", "Kirkwood Design Studio · 115 W Monroe Ave"]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </Frame>
  );
};

// 40+54+50+120+75+60+54+72+48+84 = 657; transitions 8*8 + 10 = 74 → 583 frames ≈ 19.4s
export const MORGANCO_DURATION = 583;
