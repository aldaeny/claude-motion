export type HomeCardData = {
  lines: string[];
  size: number;
  meaning: string;
  focus: string;
};

export const HOME_CARDS: HomeCardData[] = [
  {
    lines: ['يلا انزل', 'الفطور!'],
    size: 186,
    meaning: 'حتى لو الساعة ١٢… الفطور فريضة.',
    focus: 'الفطور فريضة.',
  },
  {
    lines: ['لبس', 'جاكيت!'],
    size: 212,
    meaning: 'حتى لو الحرارة ٥٠… أمك ما تقتنع.',
    focus: 'أمك ما تقتنع.',
  },
  {
    lines: ['وين رايح؟'],
    size: 230,
    meaning: 'مو سؤال… هاي مراجعة أمنية.',
    focus: 'مراجعة أمنية.',
  },
  {
    lines: ['كل صحنك!'],
    size: 230,
    meaning: 'ماكو شي اسمه «شبعت»… إلا لما يخلص الصحن.',
    focus: 'يخلص الصحن.',
  },
];
