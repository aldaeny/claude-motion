import React from 'react';
import {Mask} from '../components/primitives';
import {clamp01, easeIn, easeOut, prog, sp} from '../lib';
import type {HomeCardData} from './copy';
import {C, F} from './style';

export type HomeBeats = {
  in: number;
  meaning: number;
  end: number;
};

const FocusText: React.FC<{text: string; focus: string}> = ({text, focus}) => {
  if (!focus || !text.includes(focus)) return <>{text}</>;
  const [before, after] = text.split(focus);
  return (
    <>
      {before}
      <span style={{color: C.coral}}>{focus}</span>
      {after}
    </>
  );
};

export const HomeCard: React.FC<{t: number; frame: number; data: HomeCardData; beats: HomeBeats}> = ({
  t,
  frame,
  data,
  beats,
}) => {
  const cardOut = prog(t, beats.end - 0.32, beats.end + 0.02, easeIn);
  const pop = sp(frame, beats.meaning, {damping: 10, stiffness: 210, mass: 0.7});
  const meanIn = prog(t, beats.meaning + 0.06, beats.meaning + 0.78, easeOut);

  return (
    <div style={{position: 'absolute', inset: 0, direction: 'rtl'}}>
      {/* the line itself */}
      <div
        style={{
          position: 'absolute',
          left: 50,
          right: 50,
          top: 430,
          height: 560,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
          direction: 'rtl',
          fontFamily: F.display,
          fontSize: data.size,
          lineHeight: 1.28,
          color: C.cream,
          textShadow: '0 0 70px rgba(217,119,87,0.16)',
        }}
      >
        {data.lines.map((line, li) => {
          const k = prog(t, beats.in + li * 0.09, beats.in + li * 0.09 + 0.85, easeOut);
          const out = prog(
            t,
            beats.end - 0.3 + li * 0.03,
            beats.end + 0.03 + li * 0.03,
            easeIn,
          );
          return (
            <div key={li} style={{display: 'flex', justifyContent: 'center'}}>
              <Mask k={k} out={out} tilt={4}>
                {line}
              </Mask>
            </div>
          );
        })}
      </div>

      {/* divider */}
      <div
        style={{
          position: 'absolute',
          left: 540 - 45,
          top: 1052,
          width: 90,
          height: 4,
          borderRadius: 2,
          background: C.coral,
          opacity: 0.5 * clamp01(meanIn),
        }}
      />

      {/* what it actually means */}
      <div
        style={{
          position: 'absolute',
          left: 70,
          right: 70,
          top: 1120,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          direction: 'rtl',
          opacity: 1 - cardOut,
          transform: `translateY(${-cardOut * 18}px)`,
        }}
      >
        <span
          style={{
            fontFamily: F.sans,
            fontWeight: 700,
            fontSize: 34,
            lineHeight: 1.4,
            color: C.coral,
            padding: '7px 34px 10px',
            borderRadius: 999,
            background: 'rgba(217,119,87,0.14)',
            border: '1px solid rgba(217,119,87,0.32)',
            opacity: clamp01(pop * 1.8),
            transform: `scale(${0.7 + 0.3 * pop})`,
          }}
        >
          يعني
        </span>
        <div
          style={{
            marginTop: 20,
            fontFamily: F.sans,
            fontWeight: 800,
            fontSize: 64,
            lineHeight: 1.65,
            color: C.cream,
            textAlign: 'center',
            opacity: meanIn,
            transform: `translateY(${(1 - meanIn) * 22}px)`,
          }}
        >
          <FocusText text={data.meaning} focus={data.focus} />
        </div>
      </div>
    </div>
  );
};
