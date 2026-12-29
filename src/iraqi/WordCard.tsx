import React from 'react';
import {Mask} from '../components/primitives';
import {clamp01, easeIn, easeInOut, easeOut, prog, sp} from '../lib';
import type {Word} from './copy';
import {C, F} from './style';

export type WordBeats = {
  in: number;
  literal: number;
  strike: number;
  meaning: number;
  sub: number;
  end: number;
};

const SubLine: React.FC<{text: string; focus?: string}> = ({text, focus}) => {
  if (!focus || !text.includes(focus)) return <>{text}</>;
  const [before, after] = text.split(focus);
  return (
    <>
      {before}
      <span style={{color: C.cream, fontWeight: 700}}>{focus}</span>
      {after}
    </>
  );
};

export const WordCard: React.FC<{t: number; frame: number; data: Word; beats: WordBeats}> = ({
  t,
  frame,
  data,
  beats,
}) => {
  const wordIn = prog(t, beats.in, beats.in + 0.8, easeOut);
  const wordOut = prog(t, beats.end - 0.28, beats.end + 0.03, easeIn);
  const cardOut = prog(t, beats.end - 0.3, beats.end + 0.02, easeIn);

  const litIn = prog(t, beats.literal, beats.literal + 0.5, easeOut);
  const strikeK = prog(t, beats.strike, beats.strike + 0.34, easeInOut);

  const pop = sp(frame, beats.meaning, {damping: 10, stiffness: 210, mass: 0.7});
  const meanK = prog(t, beats.meaning + 0.04, beats.meaning + 0.8, easeOut);
  const subIn = prog(t, beats.sub, beats.sub + 0.55, easeOut);

  return (
    <div style={{position: 'absolute', inset: 0, direction: 'rtl'}}>
      {/* big word */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 152,
          display: 'flex',
          justifyContent: 'center',
          fontFamily: F.display,
          fontSize: 246,
          lineHeight: 1.3,
          color: C.cream,
          textShadow: '0 0 70px rgba(217,119,87,0.18)',
        }}
      >
        <Mask k={wordIn} out={wordOut} tilt={4}>
          {data.word}
        </Mask>
      </div>

      {/* literal translation */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 520,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 18,
          opacity: litIn * (1 - cardOut),
          transform: `translateY(${(1 - litIn) * 16 - cardOut * 16}px)`,
        }}
      >
        <span
          style={{
            fontFamily: F.sans,
            fontWeight: 700,
            fontSize: 26,
            color: C.muted,
            padding: '6px 20px 8px',
            borderRadius: 999,
            border: `1.5px solid ${C.faint}`,
            background: 'rgba(240,238,230,0.04)',
            whiteSpace: 'nowrap',
          }}
        >
          الفصحى
        </span>
        <span
          style={{
            position: 'relative',
            fontFamily: F.sans,
            fontWeight: 700,
            fontSize: 46,
            lineHeight: 1.4,
            color: C.creamDim,
            opacity: 1 - 0.45 * strikeK,
            whiteSpace: 'nowrap',
          }}
        >
          {data.literal}
          <span
            style={{
              position: 'absolute',
              right: 0,
              top: '53%',
              height: 5,
              width: `${strikeK * 100}%`,
              borderRadius: 3,
              background: C.coral,
              boxShadow: '0 0 14px rgba(217,119,87,0.45)',
              opacity: strikeK > 0.001 ? 1 : 0,
            }}
          />
        </span>
      </div>

      {/* iraqi meaning */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 636,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          direction: 'rtl',
          opacity: 1 - cardOut,
          transform: `translateY(${-cardOut * 16}px)`,
        }}
      >
        <span
          style={{
            fontFamily: F.sans,
            fontWeight: 700,
            fontSize: 26,
            lineHeight: 1.4,
            color: C.coral,
            padding: '5px 20px 7px',
            borderRadius: 999,
            background: 'rgba(217,119,87,0.14)',
            border: '1px solid rgba(217,119,87,0.32)',
            opacity: clamp01(pop * 1.8),
            transform: `scale(${0.7 + 0.3 * pop})`,
          }}
        >
          بالعراقي
        </span>
        <div
          style={{
            fontFamily: F.display,
            fontSize: 104,
            lineHeight: 1.35,
            color: C.coral,
            textShadow: '0 0 46px rgba(217,119,87,0.35)',
            whiteSpace: 'nowrap',
          }}
        >
          <Mask k={meanK} tilt={4}>
            {data.meaning}
          </Mask>
        </div>
        <div
          style={{
            fontFamily: F.sans,
            fontWeight: 600,
            fontSize: 42,
            lineHeight: 1.6,
            color: C.creamDim,
            opacity: subIn,
            transform: `translateY(${(1 - subIn) * 14}px)`,
            whiteSpace: 'nowrap',
          }}
        >
          <SubLine text={data.sub} focus={data.subFocus} />
        </div>
      </div>
    </div>
  );
};
