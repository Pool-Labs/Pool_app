import React from "react";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { EndCard } from "../components/EndCard";
import { Eyebrow, Frame, Safe } from "../components/Frame";
import { KenBurns } from "../components/KenBurns";
import { KineticText } from "../components/KineticText";
import { Reveal } from "../components/Reveal";
import { ReviewCard } from "../components/ReviewCard";
import { StarRow } from "../components/StarRow";
import { StatCounter } from "../components/StatCounter";
import { cormorant, jost } from "../fonts";
import type { Theme } from "../theme";

// Copy, credentials and the testimonial are verbatim from judithgurley.com
// (see research/gurley.json for each source URL). Monochrome palette per the site.

const gurleyDark: Theme = {
  bg: "#0b0b0b",
  fg: "#ffffff",
  accent: "#ffffff",
  accent2: "#efefef",
  muted: "#bdbdbd",
  card: "#0b0b0b",
  headingFont: cormorant,
  bodyFont: jost,
};

const gurleyLight: Theme = {
  ...gurleyDark,
  bg: "#f4f2ef",
  fg: "#1a1a1a",
  accent: "#4d494a",
  muted: "#616161",
  card: "#f4f2ef",
};

const T = 12; // transition length in frames

// A thin line that draws across under premium headlines.
const Rule: React.FC<{ delay?: number; color?: string; width?: number }> = ({
  delay = 0,
  color = "#ffffff",
  width = 260,
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        height: 2,
        backgroundColor: color,
        width: interpolate(frame - delay, [0, 14], [0, width], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    />
  );
};

const Statement: React.FC<{
  image: string;
  pos: string;
  text: string;
  zoom?: [number, number];
}> = ({ image, pos, text, zoom = [1.18, 1.06] }) => (
  <AbsoluteFill>
    <KenBurns src={image} objectPosition={pos} zoomFrom={zoom[0]} zoomTo={zoom[1]} shade={0.85} />
    <Safe justify="flex-end" gap={30}>
      <KineticText
        text={text}
        font={cormorant}
        size={124}
        weight={500}
        italic
        color="#ffffff"
        mode="rise"
        stagger={3}
        lineHeight={1.02}
      />
      <Rule delay={10} />
    </Safe>
  </AbsoluteFill>
);

const Marble: React.FC<{ dim?: number }> = ({ dim = 0.35 }) => (
  <AbsoluteFill>
    <KenBurns src="gurley/black-marble-texture.jpg" zoomFrom={1.1} zoomTo={1.2} shade={0} />
    <AbsoluteFill style={{ backgroundColor: `rgba(0,0,0,${dim})` }} />
  </AbsoluteFill>
);

const Philosophy: React.FC = () => (
  <AbsoluteFill>
    <Marble />
    <Safe gap={44}>
      <Eyebrow font={jost} color="#bdbdbd" style={{ fontWeight: 500 }}>
        The Gurley philosophy
      </Eyebrow>
      <KineticText
        text="Refreshed, not different."
        font={cormorant}
        size={132}
        weight={500}
        color="#ffffff"
        mode="rise"
        stagger={4}
        highlight={[0]}
        highlightColor="#ffffff"
        highlightText="#0b0b0b"
      />
    </Safe>
  </AbsoluteFill>
);

const Surgeon: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img
          src={staticFile("gurley/dr-gurley-portrait-black-blazer.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "49% center",
            scale: String(interpolate(frame, [0, 60], [1.12, 1.02], { extrapolateRight: "clamp" })),
          }}
        />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,0.92) 85%)" }} />
      </AbsoluteFill>
      <Safe justify="flex-end" gap={18}>
        <KineticText text="Dr. Judith Gurley" font={cormorant} size={118} weight={500} color="#ffffff" mode="rise" stagger={3} />
        <Reveal delay={10}>
          <div style={{ fontFamily: jost, fontSize: 40, fontWeight: 400, letterSpacing: 6, color: "#e6e6e6", textTransform: "uppercase" }}>
            Board-Certified Plastic Surgeon
          </div>
        </Reveal>
      </Safe>
    </AbsoluteFill>
  );
};

const Experience: React.FC = () => (
  <AbsoluteFill>
    <Marble dim={0.5} />
    <Safe gap={34}>
      <StatCounter theme={gurleyDark} value={25} suffix="+" label="years of experience" size={300} commas={false} numberFont={jost} numberWeight={300} />
      <Reveal delay={14}>
        <div style={{ fontFamily: jost, fontSize: 38, fontWeight: 300, color: "#bdbdbd", maxWidth: 820, lineHeight: 1.35 }}>
          American Board of Plastic Surgery · trained at Washington University School of Medicine
        </div>
      </Reveal>
    </Safe>
  </AbsoluteFill>
);

const TopDoctor: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#f4f2ef" }}>
    <Safe gap={30}>
      <StatCounter
        theme={gurleyLight}
        value={12}
        suffix="×"
        label="St. Louis Magazine Top Doctor"
        size={300}
        numberFont={jost}
        numberWeight={300}
        color="#1a1a1a"
        labelColor="#1a1a1a"
      />
      <Reveal delay={14}>
        <div style={{ fontFamily: jost, fontSize: 36, fontWeight: 400, letterSpacing: 2, color: "#616161" }}>
          2011 – 2025
        </div>
      </Reveal>
    </Safe>
  </AbsoluteFill>
);

const Testimonial: React.FC = () => (
  <AbsoluteFill>
    <KenBurns src="gurley/patient-smiling-mirror-consult.jpg" objectPosition="64% center" shade={0.4} blur={6} />
    <AbsoluteFill style={{ backgroundColor: "rgba(0,0,0,0.35)" }} />
    <Safe>
      <ReviewCard
        theme={gurleyLight}
        stars={0}
        quote="Everything was natural, everything was tasteful. Nothing was extreme, and that's exactly what I wanted."
        author="Dr. Gurley patient"
        source="video testimonial"
        quoteSize={66}
      />
    </Safe>
  </AbsoluteFill>
);

const Word: React.FC<{ image: string; pos: string; word: string }> = ({ image, pos, word }) => (
  <AbsoluteFill>
    <KenBurns src={image} objectPosition={pos} zoomFrom={1.08} zoomTo={1.2} shade={0.75} />
    <Safe justify="flex-end">
      <KineticText text={word} font={cormorant} size={150} weight={500} italic color="#ffffff" mode="rise" stagger={0} />
    </Safe>
  </AbsoluteFill>
);

const Reviews: React.FC = () => (
  <AbsoluteFill>
    <Marble dim={0.45} />
    <Safe gap={34}>
      <StarRow size={100} color="#ffffff" delay={2} />
      <StatCounter theme={gurleyDark} value={5} decimals={1} label="from 299+ reviews" size={260} delay={6} numberFont={jost} numberWeight={300} />
    </Safe>
  </AbsoluteFill>
);

export const GurleyNoOneWillKnow: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <Frame bg="#0b0b0b" accent="#ffffff" font={jost}>
      <TransitionSeries>
        <TransitionSeries.Sequence name="Hook - No one will know" durationInFrames={60} premountFor={fps}>
          <Statement image="gurley/patient-consultation-eyes.jpg" pos="28% center" text="No one will know." />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="Everyone will notice" durationInFrames={60} premountFor={fps}>
          <Statement image="gurley/patient-smiling-mirror-consult.jpg" pos="66% center" text="Everyone will notice." zoom={[1.05, 1.16]} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="Philosophy" durationInFrames={70} premountFor={fps}>
          <Philosophy />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="Surgeon" durationInFrames={75} premountFor={fps}>
          <Surgeon />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="25+ years" durationInFrames={90} premountFor={fps}>
          <Experience />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="Top Doctor" durationInFrames={75} premountFor={fps}>
          <TopDoctor />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="Testimonial" durationInFrames={135} premountFor={fps}>
          <Testimonial />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="Subtle" durationInFrames={45} premountFor={fps}>
          <Word image="gurley/patient-redhead-face-neck-consult.jpg" pos="22% center" word="Subtle." />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 10 })} />
        <TransitionSeries.Sequence name="Impactful" durationInFrames={45} premountFor={fps}>
          <Word image="gurley/dr-gurley-facial-balancing-patient.jpg" pos="88% center" word="Impactful." />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 10 })} />
        <TransitionSeries.Sequence name="Splendid" durationInFrames={50} premountFor={fps}>
          <Word image="gurley/dr-gurley-face-consultation-patient.jpg" pos="75% center" word="Splendid." />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence name="Reviews" durationInFrames={75} premountFor={fps}>
          <Reviews />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={springTiming({ config: { damping: 200 }, durationInFrames: 15 })} />
        <TransitionSeries.Sequence name="CTA" durationInFrames={110} premountFor={fps}>
          <EndCard
            theme={{ ...gurleyDark, headingFont: cormorant }}
            logo="gurley/logo-white-wordmark.png"
            logoWidth={720}
            headline="No One Will Know. Everyone Will Notice.®"
            cta="Book Now"
            buttonText="#0b0b0b"
            lines={["Call or text (314) 200-2910", "judithgurley.com", "9910 Clayton Rd · St. Louis, MO"]}
            background={<Marble dim={0.55} />}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </Frame>
  );
};

// 890 frames of scenes minus 131 frames of transition overlap = 759 frames ≈ 25.3s
export const GURLEY_DURATION = 759;
