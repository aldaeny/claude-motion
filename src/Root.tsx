import React from 'react';
import {Composition, Still} from 'remotion';
import timelineIraqi from '../timeline-iraqi.json';
import {ArticleCover} from './ArticleCover';
import {EffortVideo} from './EffortVideo';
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
    <Still id="ArticleCover" component={ArticleCover} width={2000} height={800} />
  </>
);
