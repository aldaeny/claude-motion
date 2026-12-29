import React from 'react';
import {Spark} from '../components/primitives';
import {HOME_CARDS} from './copy';
import {C, F} from './style';

export const HomeTopBar: React.FC<{t: number; active: number}> = ({t, active}) => {
  const showDots = active >= 0 && active < HOME_CARDS.length;
  return (
    <div
      style={{
        position: 'absolute',
        top: 100,
        left: 76,
        right: 76,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        direction: 'rtl',
        zIndex: 5,
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
        <Spark size={26} rotate={t * 40 + 12} weight={11} />
        <span
          style={{
            fontFamily: F.sans,
            fontWeight: 700,
            fontSize: 28,
            color: C.creamDim,
            opacity: 0.85,
          }}
        >
          بيت عراقي ١٠١
        </span>
      </div>
      {showDots && (
        <div style={{display: 'flex', alignItems: 'center', gap: 12, direction: 'rtl'}}>
          {HOME_CARDS.map((_, i) => (
            <div
              key={i}
              style={{
                width: i === active ? 32 : 10,
                height: 10,
                borderRadius: 5,
                background: i === active ? C.coral : i < active ? C.creamDim : C.faint,
                boxShadow: i === active ? '0 0 18px rgba(217,119,87,0.55)' : undefined,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};
