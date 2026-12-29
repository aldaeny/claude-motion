import {useEffect, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';

// Arabic faces live in public/fonts/ so renders need no extra npm packages.
const FACES: Array<[string, string, FontFaceDescriptors]> = [
  ['Lalezar', 'fonts/Lalezar-Regular.ttf', {weight: '400'}],
  ['Cairo', 'fonts/Cairo-Variable.ttf', {weight: '200 1000'}],
];

export const useArabicFonts = () => {
  const [handle] = useState(() => delayRender('arabic fonts'));
  useEffect(() => {
    Promise.allSettled(
      FACES.map(async ([family, file, descriptors]) => {
        const face = new FontFace(family, `url(${staticFile(file)})`, descriptors);
        await face.load();
        (document.fonts as unknown as {add: (font: FontFace) => void}).add(face);
      }),
    ).then((results) => {
      for (const r of results) {
        if (r.status === 'rejected') console.error('font failed to load', r.reason);
      }
      continueRender(handle);
    });
  }, [handle]);
};
