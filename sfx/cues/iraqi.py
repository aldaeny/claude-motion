"""Sound design for IraqiVideo (لهجتنا ما تنترجم). Every time comes from timeline-iraqi.json.

    python3 -m sfx sfx/cues/iraqi.py
"""

from sfx.synth import blip, chime, click, envelope, impact, pad, pop, riser, scratch, whoosh

TIMELINE = "timeline-iraqi.json"
OUT = "public/iraqi.wav"
TARGET_LUFS = -14.0

# D major: the bed sits on Dmaj7 under the lesson and lifts to D6/9 on the hero hit.
BED_A = [146.83, 220.0, 293.66, 369.99, 440.0]
BED_B = [146.83, 220.0, 293.66, 440.0, 587.33, 739.99]
WORD_NOTES = [293.66, 329.63, 369.99, 440.0]
MEAN_NOTES = [659.25, 739.99, 880.0, 987.77]
HERO_CHIME = [587.33, 880.0, 1174.66, 1479.98]


def score(mix, tl):
    s0, s5 = tl["s0"], tl["s5"]
    blocks = [tl["s1"], tl["s2"], tl["s3"], tl["s4"]]
    dur = tl["duration"]
    put = mix.put

    duck, lift = s5["enter"], s5["title1"]
    volume = envelope([
        (0, 0), (1.2, 1), (duck, 1), (duck + 0.3, 0.35),
        (lift, 0.35), (lift + 0.5, 1.15), (dur - 1.2, 1.15), (dur, 0),
    ])
    mix.put_stereo(0, *pad(dur, [(0, BED_A), (lift, BED_B)], volume=volume), gain=0.028)

    # hook: title, sub, spark
    put(0.05, chime([1318.5, 1975.5, 2637.0], dur=1.6, tau=0.5), 0.09)
    put(0.05, whoosh(0.9, 200, 1400, peak=0.3), 0.09)
    for i, t in enumerate((s0["line1"], s0["line1"] + 0.09, s0["line2"], s0["line2"] + 0.09)):
        put(t, whoosh(0.3, 500, 2400, peak=0.45), 0.1, 0.25 - i * 0.16)
    put(s0["line1"] + 0.12, blip(146.83, dur=0.35, tau=0.09), 0.22)
    put(s0["line2"] + 0.12, blip(185.0, dur=0.4, tau=0.1), 0.24)
    put(s0["sub"], pop(620, 300), 0.14)
    put(s0["sub"] + 0.01, blip(329.63, dur=0.5, tau=0.14), 0.1)
    put(s0["exit"], whoosh(0.42, 600, 3200, peak=0.4), 0.16)

    # four word cards: word in, literal, strike, meaning, example, exit
    for i, b in enumerate(blocks):
        put(b["in"], whoosh(0.36, 480, 2300, peak=0.45), 0.12, 0.2 - i * 0.13)
        put(b["in"] + 0.1, blip(WORD_NOTES[i], dur=0.55, tau=0.14), 0.2, -0.2 + i * 0.13)
        put(b["literal"], pop(700 + i * 60, 340), 0.2, 0.25)
        put(b["literal"] + 0.04, blip(440.0, dur=0.3, tau=0.08), 0.08, 0.25)
        put(b["strike"], scratch(0.34), 0.13, -0.15)
        put(b["strike"] + 0.3, click(2300), 0.14, -0.1)
        put(b["meaning"], pop(MEAN_NOTES[i], MEAN_NOTES[i] * 0.42), 0.32)
        put(b["meaning"] + 0.01, blip(MEAN_NOTES[i] / 2, dur=0.5, tau=0.14), 0.1)
        put(b["sub"], blip(220.0, dur=0.28, tau=0.06), 0.08, 0.15)
        put(b["end"] - 0.32, whoosh(0.32, 2200, 600, peak=0.55), 0.12, -0.15)
    put(blocks[3]["sub"] + 0.06, pop(880.0, 520), 0.14, 0.1)

    # hero: أحبك هواية — the only impact in the mix
    put(s5["hit"] - 1.05, riser(1.05, 260, 5200), 0.2)
    put(s5["enter"], whoosh(0.5, 300, 3800, peak=0.85, q=0.7), 0.26)
    put(s5["enter"] + 0.02, blip(440.0, dur=0.5, tau=0.12), 0.16, 0.2)
    put(s5["enter"] + 0.14, blip(587.33, dur=0.5, tau=0.12), 0.16, -0.2)
    put(s5["hit"], impact(), 0.34)
    put(s5["hit"], chime(HERO_CHIME, dur=2.2, tau=0.8), 0.15)
    put(s5["hit"] + 0.02, whoosh(0.7, 4800, 400, peak=0.2, q=0.6), 0.12)

    # closing title and footer
    for i, t in enumerate((s5["title1"], s5["title2"], s5["title2"] + 0.09)):
        put(t, whoosh(0.3, 500, 2300, peak=0.45), 0.1, -0.25 + i * 0.25)
    put(s5["title1"] + 0.12, blip(146.83, dur=0.7, tau=0.25), 0.32)
    put(s5["title1"] + 0.12, click(900), 0.08)
    put(s5["title2"] + 0.14, blip(185.0, dur=0.7, tau=0.25), 0.34)
    put(s5["title2"] + 0.14, click(1100), 0.08)
    put(s5["footer"], pop(900, 520), 0.12, -0.2)
    put(s5["footer"] + 0.12, chime([587.33, 739.99, 880.0, 1174.66], dur=2.2, tau=0.8), 0.11)
