import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Mask, Spark} from '../components/primitives';
import {clamp01, easeIn, easeOut, lerp, prog} from '../lib';
import {C, F, TL} from './style';

const Check: React.FC<{size?: number}> = ({size = 32}) => (
  <svg width={size} height={size} viewBox="0 0 26 26" style={{display: 'block'}}>
    <circle cx={13} cy={13} r={11} fill="none" stroke={C.coral} strokeWidth={2.4} />
    <path
      d="M8 13.4 L11.6 17 L18.4 9.6"
      fill="none"
      stroke={C.coral}
      strokeWidth={2.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const HomeFinale: React.FC<{t: number}> = ({t}) => {
  const s5 = TL.s5;
  if (t < s5.enter - 0.08) return null;

  const heroIn = prog(t, s5.enter, s5.enter + 0.45, easeOut);
  const heroOut = prog(t, s5.title1 - 0.3, s5.title1 + 0.05, easeIn);
  const heroLive = 1 - heroOut;

  const sparkK = prog(t, s5.enter, s5.enter + 0.8, easeOut);
  const k1 = prog(t, s5.enter + 0.05, s5.enter + 0.85, easeOut);
  const k2 = prog(t, s5.enter + 0.18, s5.enter + 0.98, easeOut);
  const k3 = prog(t, s5.enter + 0.34, s5.enter + 1.08, easeOut);

  const title1 = prog(t, s5.title1, s5.title1 + 0.85, easeOut);
  const title2 = (i: number) => prog(t, s5.title2 + i * 0.09, s5.title2 + i * 0.09 + 0.85, easeOut);
  const footIn = prog(t, s5.footer, s5.footer + 0.6, easeOut);
  const footCap = prog(t, s5.footer + 0.25, s5.footer + 0.85, easeOut);
  const titleSpark = prog(t, s5.title1 - 0.1, s5.title1 + 0.7, easeOut);
  const zoom = lerp(1.035, 1, prog(t, s5.title1, TL.duration, easeOut));

  return (
    <>
      {/* hero moment: كله… لأنهم يحبونك */}
      {t < s5.title1 + 0.2 && (
        <div style={{opacity: heroLive}}>
          <div
            style={{
              position: 'absolute',
              left: 540 - 340,
              top: 1080 - 340,
              opacity: 0.2 * clamp01(heroIn * sparkK) * heroLive,
            }}
          >
            <Spark size={680} k={sparkK} rotate={t * 26} weight={4} />
          </div>
          {[0, 1].map((i) => {
            const k = prog(t, s5.hit + i * 0.14, s5.hit + i * 0.14 + 0.9, easeOut);
            if (k <= 0 || k >= 1) return null;
            const r = lerp(200, 580, k);
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: 540 - r,
                  top: 1080 - r,
                  width: r * 2,
                  height: r * 2,
                  borderRadius: '50%',
                  border: `3px solid ${C.coral}`,
                  opacity: (1 - k) * 0.75,
                }}
              />
            );
          })}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 748,
              textAlign: 'center',
              direction: 'rtl',
              fontFamily: F.display,
              fontSize: 122,
              lineHeight: 1.25,
              color: C.creamDim,
            }}
          >
            <Mask k={k1} tilt={4}>
              كله…
            </Mask>
          </div>
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 928,
              textAlign: 'center',
              direction: 'rtl',
              fontFamily: F.display,
              fontSize: 214,
              lineHeight: 1.25,
              color: C.cream,
            }}
          >
            <Mask k={k2} tilt={4}>
              لأنهم
            </Mask>
          </div>
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 1196,
              textAlign: 'center',
              direction: 'rtl',
              fontFamily: F.display,
              fontSize: 214,
              lineHeight: 1.25,
              color: C.coral,
              textShadow: '0 0 54px rgba(217,119,87,0.5)',
            }}
          >
            <Mask k={k3} tilt={4}>
              يحبونك.
            </Mask>
          </div>
        </div>
      )}

      {/* closing title */}
      {t >= s5.title1 - 0.1 && (
        <AbsoluteFill style={{transform: `scale(${zoom})`}}>
          <div
            style={{
              position: 'absolute',
              left: 540 - 32,
              top: 566 - 32,
              opacity: clamp01(titleSpark) * 0.95,
            }}
          >
            <Spark size={64} k={titleSpark} rotate={t * 36 + 20} weight={9} />
          </div>
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 660,
              textAlign: 'center',
              direction: 'rtl',
              fontFamily: F.display,
              fontSize: 214,
              lineHeight: 1.25,
              color: C.cream,
            }}
          >
            <Mask k={title1} tilt={4}>
              ماكو أحلى
            </Mask>
          </div>
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 950,
              display: 'flex',
              justifyContent: 'center',
              gap: 44,
              direction: 'rtl',
              fontFamily: F.display,
              fontSize: 214,
              lineHeight: 1.25,
              color: C.cream,
            }}
          >
            <Mask k={title2(0)} tilt={4}>
              من
            </Mask>
            <Mask
              k={title2(1)}
              tilt={4}
              style={{color: C.coral, textShadow: '0 0 46px rgba(217,119,87,0.4)'}}
            >
              البيت.
            </Mask>
          </div>

          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 1330,
              display: 'flex',
              justifyContent: 'center',
              opacity: footIn,
              transform: `translateY(${(1 - footIn) * 14}px)`,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                direction: 'rtl',
                padding: '13px 36px 16px',
                borderRadius: 999,
                border: '1.5px solid rgba(217,119,87,0.42)',
                background: 'rgba(217,119,87,0.12)',
              }}
            >
              <Check size={34} />
              <span style={{fontFamily: F.sans, fontWeight: 700, fontSize: 36, color: C.cream}}>
                خلص الدرس
              </span>
            </div>
          </div>
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 1456,
              textAlign: 'center',
              direction: 'rtl',
              fontFamily: F.sans,
              fontWeight: 600,
              fontSize: 44,
              lineHeight: 1.6,
              color: C.creamDim,
              opacity: footCap,
            }}
          >
            الله يخلي بيوتكم.
          </div>
        </AbsoluteFill>
      )}
    </>
  );
};
