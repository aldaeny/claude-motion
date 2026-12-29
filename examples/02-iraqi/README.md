# 02 · لهجتنا ما تنترجم

22.5 s · 1080×1080 · 60 fps · stereo, −14 LUFS · source: [`src/IraqiVideo.tsx`](../../src/IraqiVideo.tsx) · timeline: [`timeline-iraqi.json`](../../timeline-iraqi.json)

Four Iraqi dialect words — شدعوة، شلونك، دقيقة، هواية — each shown with a literal Standard Arabic translation that gets struck out, then the meaning Iraqis actually intend. The last word (هواية = a lot) becomes the hero line «أحبك هواية», and the piece closes on «لهجتنا ما تنترجم.»

## Prompt

> اصنعلي موشن غرافك بلهجه عراقيه

## Process

- Storyboard in numbers first: `timeline-iraqi.json` holds every hook, word and finale beat; the components and `sfx/cues/iraqi.py` read the same file.
- Fonts: Lalezar (display) and Cairo Variable (UI), both OFL, stored in `public/fonts/` with their licences and loaded via the FontFace API (`src/iraqi/useArabicFonts.ts`), so no extra npm packages were added.
- Palette and fonts live in `src/iraqi/style.ts`; scenes are in `src/iraqi/`.
- Sound is procedural, written against the same timeline: pad bed, word pops, strike scratch, one riser and one impact on the hero moment.
- Review loop: draft render → contact sheets at every beat → checklist pass → fix → final render, waveform and loudness check.
