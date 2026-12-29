import React from 'react';
import {Mask, Spark} from '../components/primitives';
import {easeIn, easeOut, prog} from '../lib';
import {C, F, TL} from './style';

const LINE1 = ['أربع', 'كلمات'];
const LINE2 = ['ما', 'تنترجم.'];

export const Hook: React.FC<{t: number}> = ({t}) => {
  const s0 = TL.s0;
  if (t > s0.exit + 0.8) return null;

  const line = (words: string[], start: number, accentIndex: number, top: number) => (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top,
        display: 'flex',
        justifyContent: 'center',
        gap: 36,
        direction: 'rtl',
        fontFamily: F.display,
        fontSize: 164,
        lineHeight: 1.3,
        color: C.cream,
      }}
    >
      {words.map((w, i) => {
        // The first line leads its beat by 0.45s so frame 0 is already a real title frame.
        const k = prog(t, start - 0.45 + i * 0.09, start + 0.35 + i * 0.09, easeOut);
        const out = prog(t, s0.exit + i * 0.04, s0.exit + 0.42 + i * 0.04, easeIn);
        return (
          <Mask key={i} k={k} out={out} style={i === accentIndex ? {color: C.coral} : undefined}>
            {w}
          </Mask>
        );
      })}
    </div>
  );

  const subIn = prog(t, s0.sub, s0.sub + 0.6, easeOut);
  const subOut = prog(t, s0.exit + 0.05, s0.exit + 0.4, easeIn);
  const sparkK = prog(t, -0.35, 0.55, easeOut);
  const sparkOut = prog(t, s0.exit, s0.exit + 0.4, easeIn);

  return (
    <>
      {line(LINE1, s0.line1, -1, 292)}
      {line(LINE2, s0.line2, 1, 500)}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 740,
          textAlign: 'center',
          direction: 'rtl',
          fontFamily: F.sans,
          fontWeight: 600,
          fontSize: 44,
          color: C.creamDim,
          opacity: subIn * (1 - subOut),
          transform: `translateY(${(1 - subIn) * 18 - subOut * 12}px)`,
          whiteSpace: 'nowrap',
        }}
      >
        جرّب تترجمها… ما تكدر.
      </div>
      <div
        style={{
          position: 'absolute',
          left: 540 - 42,
          top: 222 - 42,
          opacity: 1 - sparkOut,
          filter: 'drop-shadow(0 0 18px rgba(217,119,87,0.55))',
        }}
      >
        <Spark size={84} k={sparkK} rotate={t * 45} weight={8} />
      </div>
    </>
  );
};
