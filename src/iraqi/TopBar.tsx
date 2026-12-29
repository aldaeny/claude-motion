import React from 'react';
import {Spark} from '../components/primitives';
import {WORDS} from './copy';
import {C, F} from './style';

export const TopBar: React.FC<{t: number; active: number}> = ({t, active}) => {
  const showDots = active >= 0 && active < WORDS.length;
  return (
    <div
      style={{
        position: 'absolute',
        top: 52,
        left: 70,
        right: 70,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        direction: 'rtl',
        zIndex: 5,
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
        <Spark size={22} rotate={t * 40 + 12} weight={11} />
        <span
          style={{
            fontFamily: F.sans,
            fontWeight: 700,
            fontSize: 25,
            color: C.creamDim,
            opacity: 0.85,
          }}
        >
          لهجة عراقية ١٠١
        </span>
      </div>
      {showDots && (
        <div style={{display: 'flex', alignItems: 'center', gap: 10, direction: 'rtl'}}>
          {WORDS.map((_, i) => (
            <div
              key={i}
              style={{
                width: i === active ? 28 : 9,
                height: 9,
                borderRadius: 5,
                background: i === active ? C.coral : i < active ? C.creamDim : C.faint,
                boxShadow: i === active ? '0 0 16px rgba(217,119,87,0.55)' : undefined,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};
