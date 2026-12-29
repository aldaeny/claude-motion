import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background} from './components/Background';
import {Grain} from './components/primitives';
import {band, clamp01} from './lib';
import {WORDS} from './iraqi/copy';
import {Finale} from './iraqi/Finale';
import {Hook} from './iraqi/Hook';
import {C, FPS, TL} from './iraqi/style';
import {TopBar} from './iraqi/TopBar';
import {useArabicFonts} from './iraqi/useArabicFonts';
import {WordCard} from './iraqi/WordCard';

const BLOCKS = [TL.s1, TL.s2, TL.s3, TL.s4];

export const IraqiVideo: React.FC = () => {
  useArabicFonts();
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const s0 = TL.s0;
  const s5 = TL.s5;

  const inWords = t >= BLOCKS[0].in - 0.1 && t < BLOCKS[3].end;
  const active = inWords ? Math.max(0, BLOCKS.findIndex((b) => t < b.end)) : -1;

  let glow = 0.16;
  glow = Math.max(
    glow,
    0.3 * band(t, s0.line2, s0.line2 + 0.6) * (1 - band(t, s0.exit, s0.exit + 0.4)),
  );
  for (const b of BLOCKS) {
    glow = Math.max(glow, 0.44 * band(t, b.meaning, b.meaning + 0.5) * (1 - band(t, b.end - 0.25, b.end)));
  }
  glow = Math.max(
    glow,
    0.95 * band(t, s5.enter, s5.enter + 0.5) * (1 - band(t, s5.title1 - 0.25, s5.title1 + 0.25)),
  );
  glow = Math.max(glow, 0.5 * band(t, s5.title2, s5.title2 + 0.7));
  glow = clamp01(glow);

  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      <Background t={t} glow={glow} glowY={54} />
      <TopBar t={t} active={active} />
      {t < s0.exit + 0.8 && <Hook t={t} />}
      {BLOCKS.map((b, i) =>
        t > b.in - 0.05 && t < b.end + 0.08 ? (
          <WordCard key={i} t={t} frame={frame} data={WORDS[i]} beats={b} />
        ) : null,
      )}
      <Finale t={t} frame={frame} />
      <Grain frame={frame} />
    </AbsoluteFill>
  );
};
