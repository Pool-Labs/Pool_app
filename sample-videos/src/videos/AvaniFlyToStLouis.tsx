import React from "react";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CountdownBadge } from "../components/CountdownBadge";
import { EndCard } from "../components/EndCard";
import { Eyebrow, Frame, Safe } from "../components/Frame";
import { KenBurns } from "../components/KenBurns";
import { KineticText } from "../components/KineticText";
import { Reveal } from "../components/Reveal";
import { ReviewCard } from "../components/ReviewCard";
import { StarRow } from "../components/StarRow";
import { StatCounter } from "../components/StatCounter";
import { manrope, montserrat, playfair } from "../fonts";
import { avaniDark, avaniLight } from "./AvaniBotoxVsDysport";

// Copy, stats and reviews are verbatim from avanidermspa.com (research/avani.json).

const T = 12; // transition length in frames

const Plane: React.FC = () => {
  // A paper-plane glyph that flies across the hook, drawn with SVG.
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = interpolate(frame, [0, 1.3 * fps], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  return (
    <svg
      width={170}
      height={170}
      viewBox="0 0 24 24"
      style={{
        position: "absolute",
        left: interpolate(p, [0, 1], [-200, 1150]),
        top: interpolate(p, [0, 1], [760, 330]),
        rotate: "-18deg",
      }}
    >
      <path d="M2 11.5 22 3l-7.5 19-3.2-7.8L2 11.5Z" fill="#dba14f" />
      <path d="M11.3 14.2 22 3" stroke="#1c3416" strokeWidth={1} />
    </svg>
  );
};

const Hook: React.FC = () => (
  <AbsoluteFill>
    <KenBurns src="avani/interior-5-waiting-lounge.jpg" objectPosition="62% center" zoomFrom={1.3} zoomTo={1.12} shade={0.9} />
    <AbsoluteFill style={{ backgroundColor: "rgba(12,24,10,0.35)" }} />
    <Plane />
    <Safe gap={20}>
      <KineticText text="Why patients" font={montserrat} size={110} weight={900} color="#ffffff" uppercase stagger={2} />
      <KineticText
        text="FLY IN"
        font={montserrat}
        size={210}
        weight={900}
        color="#1c3416"
        highlight={[0, 1]}
        highlightColor="#dba14f"
        highlightText="#1c3416"
        delay={5}
        stagger={2}
        style={{ columnGap: 0 }}
      />
      <KineticText text="to St. Louis" font={playfair} size={110} weight={700} italic color="#ffffff" delay={10} stagger={3} />
      <KineticText text="for injectables." font={montserrat} size={96} weight={900} color="#ffffff" uppercase delay={14} stagger={3} />
    </Safe>
  </AbsoluteFill>
);

const SiteQuote: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#1c3416" }}>
    <Safe gap={44}>
      <Eyebrow font={manrope} color="#dba14f">
        Straight from Avani
      </Eyebrow>
      <KineticText
        text="“Many of our patients fly or drive in solely for our injectable and skin rejuvenation treatments.”"
        font={playfair}
        size={80}
        weight={500}
        color="#ffffff"
        mode="rise"
        stagger={2}
        highlight={[4, 5, 6]}
        highlightColor="#dba14f"
        highlightText="#1c3416"
      />
    </Safe>
  </AbsoluteFill>
);

const TravelReview: React.FC<{ quote: string; author: string; image: string; pos: string }> = ({
  quote,
  author,
  image,
  pos,
}) => (
  <AbsoluteFill>
    <KenBurns src={image} objectPosition={pos} shade={0.6} blur={5} />
    <AbsoluteFill style={{ backgroundColor: "rgba(16,30,13,0.45)" }} />
    <Safe>
      <ReviewCard theme={avaniLight} quote={quote} author={author} source="Avani patient review" quoteSize={60} />
    </Safe>
  </AbsoluteFill>
);

const Reason: React.FC<{
  n: number;
  image: string;
  pos: string;
  children: React.ReactNode;
}> = ({ n, image, pos, children }) => (
  <AbsoluteFill>
    <KenBurns src={image} objectPosition={pos} shade={0.95} shadeColor="12,24,10" />
    <Safe justify="flex-end" gap={34}>
      <CountdownBadge n={n} font={montserrat} color="#ffffff" ring="#dba14f" size={190} />
      {children}
    </Safe>
  </AbsoluteFill>
);

const Trained: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 2, fps, config: { damping: 200 } });
  return (
    <AbsoluteFill style={{ backgroundColor: "#1c3416" }}>
      <Safe gap={40}>
        <CountdownBadge n={2} font={montserrat} color="#ffffff" ring="#dba14f" size={170} />
        <div
          style={{
            width: 520,
            height: 660,
            borderRadius: "260px 260px 30px 30px",
            overflow: "hidden",
            border: "6px solid #dba14f",
            opacity: s,
            scale: String(interpolate(s, [0, 1], [0.85, 1])),
          }}
        >
          <Img
            src={staticFile("avani/provider-dr-nayak.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(interpolate(frame, [0, 60], [1.05, 1.15])) }}
          />
        </div>
        <KineticText
          text="Injectors trained hands-on by Dr. Nayak"
          font={montserrat}
          size={68}
          weight={900}
          color="#ffffff"
          delay={8}
          stagger={2}
          highlight={[4, 5]}
          highlightColor="#dba14f"
          highlightText="#1c3416"
        />
        <Reveal delay={18}>
          <div style={{ fontFamily: manrope, fontSize: 42, fontWeight: 600, color: "#d9cdb8" }}>
            Yale-educated, triple-board-certified facial plastic surgeon
          </div>
        </Reveal>
      </Safe>
    </AbsoluteFill>
  );
};

const Reviews: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#fbf7f0" }}>
    <Safe gap={30}>
      <CountdownBadge n={1} font={montserrat} color="#1c3416" ring="#dba14f" size={170} />
      <StarRow delay={4} size={110} color="#dba14f" />
      <StatCounter theme={avaniLight} value={625} suffix="+" label="Reviews · 5 Stars" delay={8} size={250} color="#1c3416" />
    </Safe>
  </AbsoluteFill>
);

const Lounge: React.FC = () => (
  <AbsoluteFill>
    <KenBurns src="avani/interior-3-lounge.jpg" objectPosition="50% center" zoomFrom={1.05} zoomTo={1.2} panX={[40, -40]} shade={0.85} />
    <Safe justify="flex-end" gap={24}>
      <KineticText text="Concierge-level service" font={playfair} size={96} weight={700} italic color="#ffffff" stagger={3} mode="rise" />
      <Reveal delay={12}>
        <div style={{ fontFamily: manrope, fontSize: 44, fontWeight: 700, color: "#dba14f", letterSpacing: 2 }}>
          3 St. Louis locations · since 2010
        </div>
      </Reveal>
    </Safe>
  </AbsoluteFill>
);

export const AvaniFlyToStLouis: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <Frame bg="#1c3416" accent="#dba14f" font={montserrat}>
      <TransitionSeries>
        <TransitionSeries.Sequence name="Hook" durationInFrames={60} premountFor={fps}>
          <Hook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="Site quote" durationInFrames={110} premountFor={fps}>
          <SiteQuote />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="Review - 3 hours" durationInFrames={135} premountFor={fps}>
          <TravelReview
            quote="I live over 3 hours away and would nevertheless drive to St Louis just so he could do my Botox and fillers."
            author="R."
            image="avani/interior-1-lobby-sign.jpg"
            pos="40% center"
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="3 - Top 1%" durationInFrames={90} premountFor={fps}>
          <Reason n={3} image="avani/treatment-injection-provider.jpg" pos="center 25%">
            <KineticText
              text="Top 1% of Botox and Dysport practices nationally"
              font={montserrat}
              size={84}
              weight={900}
              color="#ffffff"
              delay={6}
              stagger={2}
              highlight={[0, 1]}
              highlightColor="#dba14f"
              highlightText="#1c3416"
            />
          </Reason>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="2 - Trained" durationInFrames={105} premountFor={fps}>
          <Trained />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="1 - Reviews" durationInFrames={85} premountFor={fps}>
          <Reviews />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="Review - trip back" durationInFrames={100} premountFor={fps}>
          <TravelReview
            quote="If I ever move, will probably make the trip back twice a year!"
            author="Aria A."
            image="avani/treatment-injector-mirror.jpg"
            pos="center 20%"
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="Lounge" durationInFrames={75} premountFor={fps}>
          <Lounge />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={springTiming({ config: { damping: 200 }, durationInFrames: 15 })} />
        <TransitionSeries.Sequence name="CTA" durationInFrames={105} premountFor={fps}>
          <EndCard
            theme={avaniLight}
            logo="avani/logo.png"
            headline="Worth the trip."
            cta="Book Online"
            buttonText="#1c3416"
            lines={["(314) 991-5438", "avanidermspa.com", "607 S. Lindbergh Blvd, Frontenac, MO"]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </Frame>
  );
};

// 865 frames of scenes minus 99 frames of transition overlap = 766 frames ≈ 25.5s
export const AVANI_FLY_DURATION = 766;
export { avaniDark };
