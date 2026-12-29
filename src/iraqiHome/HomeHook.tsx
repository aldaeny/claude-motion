import React from 'react';
import {Mask, Spark} from '../components/primitives';
import {easeIn, easeOut, prog} from '../lib';
import {C, F, TL} from './style';

const LINES = [
  {words: ['أربع', 'جمل'], beat: 'line1' as const, top: 520, accent: false},
  {words: ['تسمعها'], beat: 'line2' as const, top: 780, accent: false},
  {words: ['بكل', 'بيت.'], beat: 'line3' as const, top: 1040, accent: true},
];

export const HomeHook: React.FC<{t: number}> = ({t}) => {
  const s0 = TL.s0;
  if (t > s0.exit + 0.8) return null;

  const subIn = prog(t, s0.sub, s0.sub + 0.6, easeOut);
  const subOut = prog(t, s0.exit + 0.05, s0.exit + 0.4, easeIn);
  // The first line leads its beat by 0.45s so frame 0 is already a real title frame.
  const sparkK = prog(t, -0.35, 0.55, easeOut);
  const sparkOut = prog(t, s0.exit, s0.exit + 0.4, easeIn);

  return (
    <>
      {LINES.map((line, li) => {
        const start = s0[line.beat];
        return (
          <div
            key={li}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: line.top,
              display: 'flex',
              justifyContent: 'center',
              gap: 44,
              direction: 'rtl',
              fontFamily: F.display,
              fontSize: 190,
              lineHeight: 1.28,
              color: line.accent ? C.coral : C.cream,
            }}
          >
            {line.words.map((w, wi) => {
              const k = prog(t, start - 0.45 + wi * 0.09, start + 0.35 + wi * 0.09, easeOut);
              const out = prog(
                t,
                s0.exit + li * 0.04 + wi * 0.03,
                s0.exit + 0.42 + li * 0.04 + wi * 0.03,
                easeIn,
              );
              return (
                <Mask key={wi} k={k} out={out} tilt={4}>
                  {w}
                </Mask>
              );
            })}
          </div>
        );
      })}
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 1370,
          textAlign: 'center',
          direction: 'rtl',
          fontFamily: F.sans,
          fontWeight: 600,
          fontSize: 48,
          color: C.creamDim,
          opacity: subIn * (1 - subOut),
          transform: `translateY(${(1 - subIn) * 18 - subOut * 12}px)`,
          whiteSpace: 'nowrap',
        }}
      >
        وكل وحدة… الها معنى ثاني.
      </div>
      <div
        style={{
          position: 'absolute',
          left: 540 - 48,
          top: 380 - 48,
          opacity: 1 - sparkOut,
          filter: 'drop-shadow(0 0 20px rgba(217,119,87,0.55))',
        }}
      >
        <Spark size={96} k={sparkK} rotate={t * 45} weight={8} />
      </div>
    </>
  );
};
