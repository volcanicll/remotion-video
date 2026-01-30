import React from "react";
import { AbsoluteFill, Series } from "remotion";
import {
  Intro,
  SectionOne,
  SectionTwo,
  SectionThree,
  SectionFour,
  SectionFive,
  SectionSix,
  SectionSeven,
  Outro,
} from "./segments";
import { segmentTiming } from "./config";

export const FixYourLife: React.FC = () => {
  return (
    <AbsoluteFill>
      <Series>
        {/* Intro */}
        <Series.Sequence durationInFrames={segmentTiming.intro.duration}>
          <Intro />
        </Series.Sequence>

        {/* Section I - Identity Change */}
        <Series.Sequence durationInFrames={segmentTiming.sectionOne.duration}>
          <SectionOne />
        </Series.Sequence>

        {/* Section II - Goal-Oriented Behavior */}
        <Series.Sequence durationInFrames={segmentTiming.sectionTwo.duration}>
          <SectionTwo />
        </Series.Sequence>

        {/* Section III - Fear & Identity */}
        <Series.Sequence durationInFrames={segmentTiming.sectionThree.duration}>
          <SectionThree />
        </Series.Sequence>

        {/* Section IV - Mind Development Stages */}
        <Series.Sequence durationInFrames={segmentTiming.sectionFour.duration}>
          <SectionFour />
        </Series.Sequence>

        {/* Section V - Intelligence Definition */}
        <Series.Sequence durationInFrames={segmentTiming.sectionFive.duration}>
          <SectionFive />
        </Series.Sequence>

        {/* Section VI - One Day Protocol */}
        <Series.Sequence durationInFrames={segmentTiming.sectionSix.duration}>
          <SectionSix />
        </Series.Sequence>

        {/* Section VII - Life as Video Game */}
        <Series.Sequence durationInFrames={segmentTiming.sectionSeven.duration}>
          <SectionSeven />
        </Series.Sequence>

        {/* Outro */}
        <Series.Sequence durationInFrames={segmentTiming.outro.duration}>
          <Outro />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};

export { config } from "./config";
