import React from 'react';
import {Composition, Still} from 'remotion';
import timelineIraqiHome from '../timeline-iraqi-home.json';
import timelineIraqi from '../timeline-iraqi.json';
import {ArticleCover} from './ArticleCover';
import {EffortVideo} from './EffortVideo';
import {IraqiHome} from './IraqiHome';
import {IraqiVideo} from './IraqiVideo';
import {FPS, H, TL, W} from './lib';

export const Root: React.FC = () => (
  <>
    <Composition
      id="EffortVideo"
      component={EffortVideo}
      durationInFrames={Math.round(TL.duration * FPS)}
      fps={FPS}
      width={W}
      height={H}
    />
    <Composition
      id="IraqiDialect"
      component={IraqiVideo}
      durationInFrames={Math.round(timelineIraqi.duration * timelineIraqi.fps)}
      fps={timelineIraqi.fps}
      width={1080}
      height={1080}
    />
    <Composition
      id="IraqiHome"
      component={IraqiHome}
      durationInFrames={Math.round(timelineIraqiHome.duration * timelineIraqiHome.fps)}
      fps={timelineIraqiHome.fps}
      width={1080}
      height={1920}
    />
    <Still id="ArticleCover" component={ArticleCover} width={2000} height={800} />
  </>
);
