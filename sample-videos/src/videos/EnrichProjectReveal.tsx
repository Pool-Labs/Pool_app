import React from "react";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CountdownBadge } from "../components/CountdownBadge";
import { EndCard } from "../components/EndCard";
import { Eyebrow, Frame, Safe } from "../components/Frame";
import { KenBurns } from "../components/KenBurns";
import { KineticText } from "../components/KineticText";
import { Reveal } from "../components/Reveal";
import { ReviewCard } from "../components/ReviewCard";
import { karla, oldStandard } from "../fonts";
import type { Theme } from "../theme";

// All photos are finished projects from the enrichremodeling.com portfolio
// ("Enrichments"). The site publishes no before photos, project names or prices,
// so none are shown. Copy and reviews are verbatim (research/enrich.json).

const BRONZE = "#917047";
const TAN = "#b9905e";
const INK = "#161616";
const CREAM = "#f7f3ec";

const enrichLight: Theme = {
  bg: CREAM,
  fg: INK,
  accent: BRONZE,
  accent2: TAN,
  muted: "#584329",
  card: "#ffffff",
  headingFont: oldStandard,
  bodyFont: karla,
};

const T = 8;

const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <KenBurns
        src="enrich/kitchen-white-black-island-angle.jpg"
        zoomFrom={1.25}
        zoomTo={1.15}
        shade={0.6}
        blur={interpolate(frame, [0, 1.4 * fps], [26, 14], { extrapolateRight: "clamp" })}
      />
      <AbsoluteFill style={{ backgroundColor: "rgba(22,22,22,0.45)" }} />
      <Safe gap={24}>
        <KineticText text="Wait for" font={karla} size={110} weight={800} color="#ffffff" uppercase stagger={2} />
        <KineticText
          text="THE REVEAL"
          font={karla}
          size={150}
          weight={800}
          color={INK}
          highlight={[0, 1]}
          highlightColor={TAN}
          highlightText={INK}
          delay={4}
          stagger={2}
          style={{ columnGap: 0 }}
        />
        <Reveal delay={12}>
          <div style={{ fontFamily: oldStandard, fontStyle: "italic", fontSize: 64, color: "#ffffff" }}>
            Enrich Remodeling · St. Louis
          </div>
        </Reveal>
      </Safe>
    </AbsoluteFill>
  );
};

const CircleReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const r = interpolate(frame, [0, 0.8 * fps], [0, 120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.7, 0, 0.3, 1),
  });
  return (
    <AbsoluteFill style={{ backgroundColor: INK }}>
      <AbsoluteFill style={{ clipPath: `circle(${r}% at 50% 50%)` }}>
        <KenBurns src="enrich/kitchen-white-black-island-angle.jpg" zoomFrom={1.3} zoomTo={1.05} shade={0.55} />
      </AbsoluteFill>
      <Safe justify="flex-end" gap={20}>
        <KineticText
          text="Elegant. Highly functional."
          font={oldStandard}
          size={92}
          weight={700}
          color="#ffffff"
          mode="rise"
          delay={22}
          stagger={3}
        />
      </Safe>
    </AbsoluteFill>
  );
};

const Cut: React.FC<{ src: string; label: string; pos?: string; zoom?: [number, number] }> = ({
  src,
  label,
  pos = "center",
  zoom = [1.12, 1.0],
}) => (
  <AbsoluteFill>
    <KenBurns src={src} objectPosition={pos} zoomFrom={zoom[0]} zoomTo={zoom[1]} shade={0.6} />
    <Safe justify="flex-end">
      <KineticText
        text={label}
        font={karla}
        size={84}
        weight={800}
        color={INK}
        uppercase
        highlight={label.split(" ").map((_, i) => i)}
        highlightColor="#ffffff"
        highlightText={INK}
        stagger={2}
        letterSpacing={2}
      />
    </Safe>
  </AbsoluteFill>
);

const Reason: React.FC<{ n: number; src: string; pos?: string; text: string }> = ({ n, src, pos, text }) => (
  <AbsoluteFill>
    <KenBurns src={src} objectPosition={pos} shade={0.95} />
    <Safe justify="flex-end" gap={36}>
      <CountdownBadge n={n} font={karla} color="#ffffff" ring={TAN} size={190} />
      <KineticText text={text} font={oldStandard} size={104} weight={700} color="#ffffff" mode="rise" delay={6} stagger={3} />
    </Safe>
  </AbsoluteFill>
);

const ReviewScene: React.FC = () => (
  <AbsoluteFill>
    <KenBurns src="enrich/kitchen-white-subway-tile-island.jpg" objectPosition="55% center" shade={0.4} blur={8} />
    <AbsoluteFill style={{ backgroundColor: "rgba(88,67,41,0.45)" }} />
    <Safe gap={40}>
      <Eyebrow font={karla} color="#ffffff">
        Real client review
      </Eyebrow>
      <ReviewCard
        theme={enrichLight}
        quote="Enrich Remodeling transformed our kitchen beautifully. The attention to detail and professionalism was outstanding."
        author="Michael H."
        quoteSize={60}
      />
    </Safe>
  </AbsoluteFill>
);

export const EnrichProjectReveal: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <Frame bg={INK} accent={TAN} font={karla}>
      <TransitionSeries>
        <TransitionSeries.Sequence name="Hook" durationInFrames={38} premountFor={fps}>
          <Hook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 6 })} />
        <TransitionSeries.Sequence name="Reveal" durationInFrames={66} premountFor={fps}>
          <CircleReveal />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />
        {/* Hard cuts on the beat for the portfolio montage */}
        <TransitionSeries.Sequence name="Cut - kitchen" durationInFrames={32} premountFor={fps}>
          <Cut src="enrich/kitchen-white-black-island-wide.jpg" label="Kitchens" pos="60% center" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence name="Cut - bath" durationInFrames={32} premountFor={fps}>
          <Cut src="enrich/teal-bathroom-freestanding-tub-portrait.jpg" label="Bathrooms" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence name="Cut - feature wall" durationInFrames={32} premountFor={fps}>
          <Cut src="enrich/fireplace-feature-wall-linear.jpg" label="Fireplace feature walls" pos="70% center" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence name="Cut - full home" durationInFrames={32} premountFor={fps}>
          <Cut src="enrich/midcentury-living-stone-fireplace.jpg" label="Full home remodeling" pos="30% center" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence name="Cut - open concept" durationInFrames={34} premountFor={fps}>
          <Cut src="enrich/living-room-vaulted-beams-hero.jpg" label="Open concept" pos="45% center" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="3 - Insured" durationInFrames={38} premountFor={fps}>
          <Reason n={3} src="enrich/bathroom-wave-mural-steam-shower.jpg" pos="45% center" text="Fully insured." />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
        <TransitionSeries.Sequence name="2 - Free consult" durationInFrames={38} premountFor={fps}>
          <Reason n={2} src="enrich/bathroom-freestanding-tub-marble.jpg" text="Free consultations." />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
        <TransitionSeries.Sequence name="1 - Clear pricing" durationInFrames={44} premountFor={fps}>
          <Reason n={1} src="enrich/kitchen-dark-modern-wood-cabinets.jpg" pos="35% center" text="Clear pricing. No surprises." />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="Review" durationInFrames={78} premountFor={fps}>
          <ReviewScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={springTiming({ config: { damping: 200 }, durationInFrames: 10 })} />
        <TransitionSeries.Sequence name="CTA" durationInFrames={84} premountFor={fps}>
          <EndCard
            theme={enrichLight}
            brandName="ENRICH REMODELING"
            headline="Built Around Your Vision"
            cta="Request Free Consultation"
            buttonText="#ffffff"
            background={
              <AbsoluteFill>
                <KenBurns src="enrich/kitchen-white-subway-tile-island.jpg" shade={0} zoomFrom={1.1} zoomTo={1.2} />
                <AbsoluteFill style={{ backgroundColor: "rgba(247,243,236,0.9)" }} />
              </AbsoluteFill>
            }
            lines={["Call or text 314-920-3967", "enrichremodeling.com", "Clayton · Ladue · Frontenac · Chesterfield · Kirkwood"]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </Frame>
  );
};

// 38+66+32*4+34+38+38+44+78+84 = 548; transitions 6+8+8+6+6+8+10 = 52 → 496 frames ≈ 16.5s
export const ENRICH_DURATION = 496;
