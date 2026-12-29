# 03 · ماكو أحلى من البيت

23.2 s · 1080×1920 · 60 fps · stereo, −14 LUFS · source: [`src/IraqiHome.tsx`](../../src/IraqiHome.tsx) · timeline: [`timeline-iraqi-home.json`](../../timeline-iraqi-home.json)

Vertical piece about four lines heard in every Iraqi home — «يلا انزل الفطور!»، «لبس جاكيت!»، «وين رايح؟»، «كل صحنك!» — each followed by what it really means, then the warm turn: «كله… لأنهم يحبونك.» and «ماكو أحلى من البيت.»

## Prompt

> انشأ انت

## Process

- Storyboard in numbers first: `timeline-iraqi-home.json` holds every beat; `src/iraqiHome/` has the scenes, `src/IraqiHome.tsx` assembles them.
- Reuses the series palette and the Arabic fonts (Lalezar, Cairo) defined in `src/iraqi/style.ts`.
- Sound: `sfx/cues/iraqi_home.py`, G major, procedural, one riser and one impact on the hero moment.
- Review loop: draft render via GitHub Actions, contact sheets at every beat, checklist pass, final render with waveform and loudness check.
- Commands: `npm run draft:home`, `npm run build:home`, `npm run sfx:home`.
