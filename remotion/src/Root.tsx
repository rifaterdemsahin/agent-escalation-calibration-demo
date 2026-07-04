import React from 'react';
import { Composition } from 'remotion';
import Scene1Title from './compositions/Scene1Title';
import Scene2Naive from './compositions/Scene2Naive';
import Scene3Resilient from './compositions/Scene3Resilient';
import Scene4Metrics from './compositions/Scene4Metrics';
import Step1Domain from './compositions/Step1Domain';
import Step2CLI from './compositions/Step2CLI';
import Step4Outro from './compositions/Step4Outro';
import FullVideo from './compositions/FullVideo';

const FPS = 30;

const sharedProps = {
  svgData: undefined as string | undefined,
  audioSrc: undefined as string | undefined,
  script: undefined as string | undefined,
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Scene1Title"
        component={Scene1Title}
        durationInFrames={4 * FPS}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={sharedProps}
      />
      <Composition
        id="Scene2Naive"
        component={Scene2Naive}
        durationInFrames={8 * FPS}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={sharedProps}
      />
      <Composition
        id="Scene3Resilient"
        component={Scene3Resilient}
        durationInFrames={10 * FPS}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={sharedProps}
      />
      <Composition
        id="Scene4Metrics"
        component={Scene4Metrics}
        durationInFrames={6 * FPS}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={sharedProps}
      />
      <Composition
        id="Step1Domain"
        component={Step1Domain}
        durationInFrames={5 * FPS}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={sharedProps}
      />
      <Composition
        id="Step2CLI"
        component={Step2CLI}
        durationInFrames={5 * FPS}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={sharedProps}
      />
      <Composition
        id="Step4Outro"
        component={Step4Outro}
        durationInFrames={4 * FPS}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={sharedProps}
      />
      <Composition
        id="FullVideo"
        component={FullVideo}
        durationInFrames={37 * FPS}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={sharedProps}
      />
    </>
  );
};
