export type Word = {
  word: string;
  literal: string;
  meaning: string;
  sub: string;
  subFocus?: string;
};

export const WORDS: Word[] = [
  {
    word: 'شدعوة',
    literal: '«أيّ دعوة؟»',
    meaning: '«معقولة؟!»',
    sub: 'تقولها لمن يبالغ… أو يقول شي غريب.',
  },
  {
    word: 'شلونك',
    literal: '«كيف… لونك؟»',
    meaning: '«هلا بيك!»',
    sub: 'تحية… مو سؤال عن اللون.',
  },
  {
    word: 'دقيقة',
    literal: '«٦٠ ثانية»',
    meaning: '«بعد شوية…»',
    sub: 'بس لا تحسبها بالثواني.',
  },
  {
    word: 'هواية',
    literal: '«هواية»: شي تسويه بوقت فراغك',
    meaning: '«كثير…»',
    sub: 'مثل: أحبك هواية.',
    subFocus: 'أحبك هواية.',
  },
];
