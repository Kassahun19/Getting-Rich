export interface MarqueeConcept {
  label: string;
  color: string;
  description: string;
}

export interface StatItem {
  value: number;
  suffix?: string;
  label: string;
  sublabel: string;
  icon: string;
  gradient: string;
  barWidth: number;
}

export interface MindComparisonRow {
  dimension: string;
  conscious: string;
  subconscious: string;
  icon?: string;
  metricBadge?: string;
}

export interface ParadigmShiftRow {
  oldParadigm: string;
  newParadigm: string;
}

export interface RepetitionStep {
  step: string;
  titleAm: string;
  titleEn: string;
  detail: string;
}

export interface PracticalOutcome {
  num: string;
  icon: string;
  chapter: string;
  title: string;
  description: string;
  benefit: string;
  gradient: string;
  shadow: string;
  delay: string;
}

export interface ChapterTabItem {
  id: string;
  tabLabel: string;
  icon: string;
  chapterLabel: string;
  title: string;
  summary: string;
  bullets: string[];
  chips: string[];
  stats: Array<{ value: number; suffix?: string; label: string }>;
}

export interface CorePillar {
  number: string;
  titleAm: string;
  titleEn: string;
  amharicOverview: string;
  englishDeliverable: string;
  gradient: string;
  accent: string;
}

export interface ChapterIndexEntry {
  chapter: string;
  title: string;
  pillar: string;
}

export interface RoadmapPhase {
  phase: string;
  days: string;
  titleEn: string;
  objective: string;
  actions: string[];
  progress: number;
}

export interface MonkRule {
  num: string;
  title: string;
  ordinary: string;
  monkMode: string;
}

export interface DailyScheduleBlock {
  timeAm: string;
  timeEn: string;
  protocol: string;
  purpose: string;
}

export interface PovertyTrap {
  num: string;
  trap: string;
  antidote: string;
}

export interface WealthVehicle {
  id: string;
  title: string;
  executionPath: string;
  category: 'digital' | 'knowledge' | 'commerce' | 'remote' | 'investing';
  categoryLabel: string;
}

export interface PrintableTracker {
  num: string;
  icon: string;
  title: string;
  titleAm: string;
  description: string;
  gradient: string;
  shadow: string;
  delay: string;
  bars: [number, number, number];
}

export interface ReaderProfile {
  icon: string;
  title: string;
  description: string;
  gradient: string;
  shadow: string;
  delay: string;
}

export interface ComparisonPair {
  id: string;
  toggleLabel: string;
  headingLeft: string;
  headingRight: string;
  leftItems: string[];
  rightItems: string[];
  leftOutcome: string;
  rightOutcome: string;
}

export interface FaqItem {
  num: string;
  question: string;
  answer: string;
}

export const HERO_DATA = {
  badgeTag: '50+ PAGES',
  generalEbookTitle: 'የሀብታምነትና የስኬት ሳይንስ — Complete Wealth Master eBook',
  titleWords: [
    { text: 'የሀብታምነት', highlight: 'none' },
    { text: 'ሳይንስ፦', highlight: 'gA' },
    { text: 'THE', highlight: 'none' },
    { text: 'SCIENCE', highlight: 'gB' },
    { text: 'OF', highlight: 'none' },
    { text: 'GETTING', highlight: 'gC' },
    { text: 'RICH', highlight: 'gA' },
  ] as const,
  subtitleLine: 'የስኬት መጽሐፍ እና የለውጥ መመሪያ',
  rotatorLabel: '6 ወር · ተሰወር',
  rotatorPhrases: [
    'ለ 6 ወራት ይህን አድርግና ውጤቱን ዕይ',
    'ድብቁን አዕምሮ (95%) በፓራዳይም ሺፍት ቅረጽ',
    '15 የድህነት ወጥመዶችን ከሥራቸው አስወግድ',
    'ከ50 የሀብት መንገዶች 1 መርጠህ 180 ቀን ተግብር',
  ],
  leadPrefix: 'የታላቁን ፈላስፋ የዋላስ ዲ. ዋትልስ ',
  leadBold1: '«The Science of Getting Rich»',
  leadMiddle: ' ዘላለማዊ የሀብት ህግጋት ከጥልቅ የንቁና ድብቅ አዕምሮ ',
  leadBold2: 'ፓራዳይም ሺፍት ሳይንስ እና የ180 ቀን የለውጥ ካርታ',
  leadSuffix: ' ጋር አጣምሮ በቀላል አማርኛ እና እንግሊዝኛ የሚያቀርብ 50+ ገጽ የተግባር መጽሐፍ።',
  metaItems: [
    'በአማርኛ እና እንግሊዝኛ',
    '50+ ገጽ Deluxe Edition',
    '18 ምዕራፎች + 6 Printable ቅጾች',
  ],
  heroMiniStats: [
    { icon: '📚', value: 18, suffix: '', label: 'ምዕራፎች (Ch. 0–18)', width: 0.92 },
    { icon: '💎', value: 50, suffix: '', label: 'የሀብት መንገዶች', width: 0.96 },
    { icon: '🖨️', value: 6, suffix: '', label: 'Printable ቅጾች', width: 0.78 },
  ],
  heroQuoteCover: '«ለ 6 ወራት ይህን አድርግና ውጤቱን ዕይ» | «ለ 6 ወር ተሰወር»',
};

export const MARQUEE_ROW_1: MarqueeConcept[] = [
  { label: 'Paradigm Shift', color: '#ffd34d', description: 'ድብቁን አዕምሮ (95%) በአዲስ ፕሮግራም መቅረጽ' },
  { label: 'Certain Way', color: '#22d3ee', description: 'ልክ እንደ ሂሳብ በተወሰነ ሳይንሳዊ መንገድ መሥራት' },
  { label: 'Creative Mind', color: '#2ee6a8', description: 'ከውድድር ወጥቶ አዲስ እሴትና ሀብት መፍጠር' },
  { label: 'Use Value > Cash', color: '#fb923c', description: 'ከምትቀበለው ገንዘብ በላይ ተጨባጭ ጥቅም መስጠት' },
  { label: 'Law of Gratitude', color: '#c084fc', description: 'ለሚመጣው ሀብት ቀድሞ በጥልቅ ልብ ማመስገን' },
  { label: '6-Month Monk Mode', color: '#60a5fa', description: 'ለ180 ቀናት ከጫጫታ ተሰውሮ በራዕይ ላይ ማተኮር' },
  { label: 'Efficient Action', color: '#34d399', description: 'ዛሬ መሠራት የሚችለውን ሁሉ በላቀ ብቃት መፈጸም' },
  { label: 'Wealth Math', color: '#facc15', description: '50/30/20 ሒሳብ፣ Rule of 72 እና የብዜት ህግ' },
];

export const MARQUEE_ROW_2: MarqueeConcept[] = [
  { label: '15 Poverty Traps', color: '#ff7a8c', description: 'ሀብትን የሚገድሉ 15 አደገኛ ልማዶችና መዳኛቸው' },
  { label: '50 Wealth Vehicles', color: '#22d3ee', description: 'በ6 ወር ውስጥ ሀብት የሚገነባባቸው 50 መንገዶች' },
  { label: '180-Day Roadmap', color: '#ffd34d', description: 'በ3 ምዕራፎች የተከፈለ የ6 ወር የለውጥ ካርታ' },
  { label: '6 Printable Trackers', color: '#a855f7', description: 'አትመው በየቀኑ የሚሞሏቸው 6 መከታተያ ቅጾች' },
  { label: 'Right Use of Will', color: '#60a5fa', description: 'ሌሎችን ሳይሆን ራስህን በዲሲፕሊን የመቆጣጠር ኃይል' },
  { label: 'Impression of Increase', color: '#2ee6a8', description: 'ለምታገኘው ሰው ሁሉ የእድገትና የተስፋ ስሜት መስጠት' },
  { label: 'Legacy Wealth', color: '#fb923c', description: 'ከንቁ ገቢ ወደ ፓሲቭ ገቢ እና የትውልድ ቅርስ' },
];

export const CREDIBILITY_STATS: StatItem[] = [
  {
    value: 50,
    suffix: '+',
    label: 'ገጽ የተሟላ መመሪያ',
    sublabel: 'Deluxe Illustrated Master Edition',
    icon: '📖',
    gradient: 'var(--gA)',
    barWidth: 0.95,
  },
  {
    value: 18,
    suffix: '',
    label: 'ምዕራፎች (Ch. 0–18)',
    sublabel: 'ከፓራዳይም ሺፍት እስከ ትውልድ ቅርስ',
    icon: '📚',
    gradient: 'var(--gB)',
    barWidth: 0.9,
  },
  {
    value: 50,
    suffix: '',
    label: 'የሀብት መንገዶች (W1–W50)',
    sublabel: 'በ5 ዘርፎች የተከፈሉ',
    icon: '💎',
    gradient: 'var(--gD)',
    barWidth: 1,
  },
  {
    value: 15,
    suffix: '',
    label: 'የድህነት ወጥመዶች',
    sublabel: 'ከሳይንሳዊ መዳኛ መፍትሔ ጋር',
    icon: '🚨',
    gradient: 'var(--gC)',
    barWidth: 0.78,
  },
  {
    value: 180,
    suffix: '',
    label: 'ቀን የለውጥ ካርታ',
    sublabel: 'ቀን 1 → ቀን 180 (6 ወራት)',
    icon: '🗺️',
    gradient: 'linear-gradient(90deg,#22d3ee,#3b82f6)',
    barWidth: 1,
  },
  {
    value: 6,
    suffix: '',
    label: 'Printable Trackers',
    sublabel: 'Forms 01–06 + የብቃት ምስክር ወረቀት',
    icon: '🖨️',
    gradient: 'linear-gradient(90deg,#ec4899,#ff9d0a)',
    barWidth: 0.72,
  },
];

export const CORE_AXIOM = {
  badge: 'THE CORE AXIOM · የመጽሐፉ ዋና መርህ',
  headline: 'ሀብታም መሆን የዕድል ወይም የዘር ጉዳይ አይደለም፤ ልክ እንደ ሂሳብ ትክክለኛ ሳይንስ ነው።',
  quote:
    '«ሀብታም መሆን የአካባቢ፣ የዕድል ወይም የዘር ጉዳይ አይደለም፤ ልክ እንደ ሂሳብ እና ፊዚክስ ቋሚ ህግጋት ያሉት ትክክለኛ ሳይንስ ነው። በዚህ መጽሐፍ ውስጥ የተቀመጠውን <የተወሰነ መንገድ> (Certain Way) ለ6 ወራት ያህል ከትኩረት ጋር የሚተገብር ማንኛውም ሰው መበልጸጉ የማይቀር ሳይንሳዊ ውጤት ነው።»',
  steps: [
    {
      num: '1',
      title: 'የድብቁ አዕምሮ ፓራዳይም ሺፍት',
      sub: '95% ኃይል ያለውን ንቃተ-ህሊና መቅረጽ',
    },
    {
      num: '2',
      title: 'በፈጠራ አእምሮ እሴት መፍጠር',
      sub: 'Use Value > Cash Value & Gratitude',
    },
    {
      num: '3',
      title: 'የ6 ወር ጥልቅ ትኩረትና ተግባር',
      sub: '180-Day Monk Mode & Efficient Action',
    },
  ],
};

export const MASTER_WEALTH_FORMULA = {
  title: 'ዋናው የሀብታምነት ሳይንስ ቀመር',
  subtitle: 'THE MASTER WEALTH EQUATION',
  tokens: [
    { text: 'ግልጽ ራዕይ (Vision)', isResult: false },
    { text: 'የማይናወጥ እምነት (Faith)', isResult: false },
    { text: 'ውጤታማ ተግባር (Action)', isResult: false },
    { text: 'የ6 ወር ጥልቅ ትኩረት (180 Days)', isResult: false },
    { text: '🏆 የማይቀር ብልጽግና', isResult: true },
  ],
  covenant:
    'ንጹሕ ፓራዳይም ሺፍት + የድብቅ አዕምሮ ተደጋጋሚነት + የፈጠራ አእምሮ + የ6 ወር ጥልቅ ተግባር = የማይቆም ብልጽግና!',
};

export const MIND_SCIENCE_COMPARISON: MindComparisonRow[] = [
  {
    dimension: '1. የኃይል ድርሻ (Power Share)',
    conscious: 'የዕለት ተዕለት ባህሪያችንን 5% ብቻ ይቆጣጠራል።',
    subconscious: 'የሕይወታችንን ውሳኔ፣ ልማድና ውጤት 95% ይቆጣጠራል!',
    icon: '⚡',
    metricBadge: '5% vs 95%',
  },
  {
    dimension: '2. ዋና ተግባር (Core Function)',
    conscious: 'ማሰብ፣ መመርመር፣ ማቀድ፣ መምረጥ እና ሀሳብ ማመንጨት።',
    subconscious: 'የተቀበለውን ፕሮግራም (ፓራዳይም) ያለማቋረጥ በተግባር መፈጸም።',
    icon: '⚙️',
    metricBadge: 'ዘር ዘሪ vs ለም መሬት',
  },
  {
    dimension: '3. የመምረጥ ችሎታ (Rejection Power)',
    conscious: 'ሀሳብን «እቀበላለሁ» ወይም «አልቀበልም» የማለት ነፃ ፈቃድ አለው።',
    subconscious: 'መቃወም አይችልም! የገባለትን ሀሳብ ሁሉ እንደ ፍጹም እውነት ይቀበላል።',
    icon: '🛡️',
    metricBadge: 'Filter vs Full Accept',
  },
  {
    dimension: '4. ፓራዳይም የት ይኖራል?',
    conscious: 'ፓራዳይም እዚህ አይቀመጥም፤ ንቁ አዕምሮ አዲስ እውቀት ብቻ ይማራል።',
    subconscious: 'ፓራዳይም የሚቀመጠውና የሚኖረው በድብቁ አዕምሮ ውስጥ ነው!',
    icon: '🧬',
    metricBadge: 'Deep Root Shift',
  },
  {
    dimension: '5. የመሥሪያ ፍጥነት (Processing Speed)',
    conscious: 'በሰከንድ ወደ 40–50 መረጃዎችን ብቻ ያስተናግዳል (ዘገምተኛ)።',
    subconscious: 'በሰከንድ ከ40 ሚሊዮን በላይ መረጃዎችን ያስተናግዳል (እጅግ ፈጣን)።',
    icon: '🚀',
    metricBadge: '40–50 vs 40M+/sec',
  },
  {
    dimension: '6. የሚነቃቃበት ቋንቋ (Language)',
    conscious: 'በቃላት፣ በሎጂክ፣ በንባብ እና በሒሳባዊ ስሌት ይሠራል።',
    subconscious: 'በምስል (Visualization)፣ በስሜት (Emotion) እና በተደጋጋሚነት (Repetition) ይሠራል።',
    icon: '🎨',
    metricBadge: 'Alpha/Theta Key',
  },
];

export const PARADIGM_SHIFTS: ParadigmShiftRow[] = [
  {
    oldParadigm: '«ገንዘብ ለማግኘት ቀን ከሌሊት በጉልበት መልፋት አለብኝ»',
    newParadigm: '«ሀብት የሚፈጠረው በተወሰነ ሳይንሳዊ መንገድ በማሰብና ከፍተኛ እሴት በመፍጠር ነው»',
  },
  {
    oldParadigm: '«ገንዘብ ውስን ነው፤ ሌላው ሲበለጽግ ለእኔ የሚተርፍ የለም»',
    newParadigm: '«ሀብት ማለቂያ የለውም፤ በፈጠራ አእምሮ አዲስ ገበያና አዲስ ሀብት መፍጠር እችላለሁ»',
  },
  {
    oldParadigm: '«ካፒታልና ዘመድ ስለሌለኝ ትልቅ ነገር መጀመር አልችልም»',
    newParadigm: '«ዛሬ ባለኝ እውቀትና ቦታ ጀምሬ፣ በ6 ወር ጥልቅ ትኩረት ታላቅ ውጤት እገነባለሁ»',
  },
  {
    oldParadigm: '«ስህተትና ውድቀት መጨረሻዬ ናቸው»',
    newParadigm: '«እያንዳንዱ መሰናክል ቀመሬን አሻሽዬ ወደ ትልቅ ስኬት የምሸጋገርበት መማሪያ ነው»',
  },
  {
    oldParadigm: '«የሌሎችን አስተያየትና ማኅበራዊ ጫጫታ መከተል አለብኝ»',
    newParadigm: '«ለ6 ወር ተሰውሬ በራዕዬና በውጤታማ ተግባር ላይ ብቻ በማተኮር ሕይወቴን እቀይራለሁ»',
  },
];

export const REPETITION_STEPS: RepetitionStep[] = [
  {
    step: '01',
    titleAm: 'ግልጽ የአሁን-ጊዜ ዓረፍተ ነገር መቅረጽ',
    titleEn: 'Present-Tense Scripting',
    detail: 'ድብቁ አዕምሮ «ነገ» የሚል ጊዜ አያውቅም፤ መሆን የምትፈልገውን ነገር አስቀድመህ እንዳገኘኸው አድርገህ በአሁን ጊዜ ጻፈው።',
  },
  {
    step: '02',
    titleAm: 'ጠዋት እና ማታ በ Alpha/Theta መስኮት መደጋገም',
    titleEn: 'The Alpha/Theta Window',
    detail: 'ከእንቅልፍ እንደነቃህ የመጀመሪያዎቹ 20 ደቂቃዎች እና ማታ እንቅልፍ ሊወስድህ ሲል ቢያንስ 10 ጊዜ ጮክ ብለህ እና በጥልቅ ስሜት አንብበው።',
  },
  {
    step: '03',
    titleAm: 'በምናብ መሳል እና ስሜትን መቀላቀል',
    titleEn: 'Vivid Visualization + High Emotion',
    detail: 'ቃላትን በባዶ መደጋገም ብቻውን ድብቁን አዕምሮ አይቀይረውም፤ ደስታ፣ ኩራት እና ምስጋናን በልብህ ተሰማ — ስሜት የማተሚያ ቀለም ነው።',
  },
  {
    step: '04',
    titleAm: 'የ6 ወር የአካባቢ መሰወር',
    titleEn: '6-Month Environmental Isolation',
    detail: 'በአንድ በኩል ስለ ሀብት እየደጋገምክ በሌላ በኩል ስለ ፍርሃትና የኑሮ ውድነት ወሬ እንዳይበረዝ ለ180 ቀናት ከጫጫታ ተሰወር።',
  },
  {
    step: '05',
    titleAm: 'ፈጣን አካላዊ ተግባር እና መድገም',
    titleEn: 'Physical Action Reinforcement',
    detail: 'ድብቁን አዕምሮ የሚያምነው ስለ ራዕዩ ሳይሆን ስለሚወሰድ እርምጃ ነው፤ በየዕለቱ አንድ ገቢ አምጪ ውጤታማ ተግባር ፈጽም።',
  },
];

export const PRACTICAL_OUTCOMES: PracticalOutcome[] = [
  {
    num: '01',
    icon: '🧠',
    chapter: 'ምዕራፍ 0',
    title: 'የንቁና ድብቅ አዕምሮ ፓራዳይም ሺፍት (5% vs 95%)',
    description: 'የድህነትና የፍርሃት ፕሮግራምን አስወግደው 95% ኃይል ያለውን ድብቁን አዕምሮ በ5ቱ የመደጋገም እርምጃዎች ይቅረጹ።',
    benefit: 'ውስጣዊ አቅምን ከሀብት ህግ ጋር ማስተካከል',
    gradient: 'var(--gC)',
    shadow: '#c04bd8',
    delay: '0s',
  },
  {
    num: '02',
    icon: '💡',
    chapter: 'ምዕራፍ 1–3',
    title: 'የተወሰነ የማሰብ ጥበብ (Thinking in a Certain Way)',
    description: 'ሀብታም የመሆን ተፈጥሯዊ መብትን ተረድቶ በግልጽ ራዕይ፣ በጽኑ ዓላማ እና በማይናወጥ እምነት የሀብት ህግን መኖር።',
    benefit: 'ከግምት የጸዳ ግልጽ የ6 ወር ራዕይ',
    gradient: 'linear-gradient(135deg,#38bdf8,#3b82f6)',
    shadow: '#38a8f8',
    delay: '-0.6s',
  },
  {
    num: '03',
    icon: '🙏',
    chapter: 'ምዕራፍ 4–5',
    title: 'ከውድድር ወደ ፈጠራ አእምሮ እና የምስጋና ድግግሞሽ',
    description: 'የሌሎችን ድርሻ ከመንጠቅ ወጥተው አዲስ እሴት መፍጠር እና በ3ቱ የምስጋና ኃይሎች ከታላቁ ምንጭ ጋር መገናኘት።',
    benefit: 'ማለቂያ የሌለው የእድልና የፈጠራ አመለካከት',
    gradient: 'var(--gD)',
    shadow: '#22d3a8',
    delay: '-1.2s',
  },
  {
    num: '04',
    icon: '⚖️',
    chapter: 'ምዕራፍ 6',
    title: 'የእሴት መለዋወጥ ህግ (Use Value > Cash Value)',
    description: 'ከደንበኛ ከሚቀበሉት ገንዘብ የበለጠ ተጨባጭ ጥቅም በመስጠት ተደጋጋሚ ደንበኛና ታማኝ ብራንድ መገንባት።',
    benefit: 'የማያቋርጥ የተጠቃሚ እምነትና ገቢ',
    gradient: 'var(--gA)',
    shadow: '#ff9d0a',
    delay: '-1.8s',
  },
  {
    num: '05',
    icon: '🥷',
    chapter: 'ምዕራፍ 7',
    title: 'የ6 ወር የመሰወር ስትራቴጂ (5ቱ Monk-Mode ህጎች)',
    description: 'Digital Detox፣ የጓደኞች ማጣሪያ፣ 5:00 AM Rule፣ Rule of One እና በዝምታ የመሥራት ዲሲፕሊን።',
    benefit: '180 ቀን ያለ መዘናጋት ጥልቅ ትኩረት',
    gradient: 'linear-gradient(135deg,#7c8bff,#9b6bff)',
    shadow: '#7c6bff',
    delay: '-2.4s',
  },
  {
    num: '06',
    icon: '⚡',
    chapter: 'ምዕራፍ 8',
    title: 'ውጤታማ ተግባር (Efficient Action vs. Busy Work)',
    description: 'አሁን ባለህበት ቦታ በመጀመር ዛሬ መሠራት የሚችለውን ሁሉ ጨርሶ በየዕለቱ 1 ገቢ አምጪ ተግባር መፈጸም።',
    benefit: 'ከከንቱ ልፋት ወደ ተጨባጭ የዕለት ውጤት',
    gradient: 'var(--gD)',
    shadow: '#22d3a8',
    delay: '-3.0s',
  },
  {
    num: '07',
    icon: '🧮',
    chapter: 'ምዕራፍ 9',
    title: 'የሀብት ሒሳብ (50/30/20፣ Pay Yourself First & Rule of 72)',
    description: '20–30% ቅድሚያ ለራስ መክፈል፣ ንብረትን ከዕዳ መለየት፣ እና በብዜት ህግ (72 ÷ የትርፍ %) ገንዘብን ማሳደግ።',
    benefit: 'ገቢን ወደ ቋሚ ንብረት የመቀየር ቀመር',
    gradient: 'var(--gA)',
    shadow: '#ff9d0a',
    delay: '-3.6s',
  },
  {
    num: '08',
    icon: '🚨',
    chapter: 'ምዕራፍ 10',
    title: '15 የድህነት ወጥመዶች እና ሳይንሳዊ መዳኛዎቻቸው',
    description: 'ከገንዘብ ጥላቻ እስከ Lifestyle Inflation እና ርካሽ ዶፓሚን — ሀብትን የሚገድሉ 15 ልማዶችን ማስወገድ።',
    benefit: 'ቁጠባንና ትኩረትን ከብክነት መጠበቅ',
    gradient: 'linear-gradient(135deg,#ff5a6e,#ec4899)',
    shadow: '#ec4899',
    delay: '-4.2s',
  },
  {
    num: '09',
    icon: '💎',
    chapter: 'ምዕራፍ 11–13',
    title: '50 የሀብት መንገዶች፣ 180 ቀን ካርታ እና 6 Printable ቅጾች',
    description: 'በ5 ዘርፎች የተከፈሉ 50 ከፍተኛ ገቢ አምጪ መንገዶች፣ ዕለታዊ ሰዓት ሰሌዳ እና 6 Print-Ready Worksheets።',
    benefit: 'ከጽንሰ-ሀሳብ ወደ የ6 ወር ተግባራዊ ፍሬ',
    gradient: 'var(--gC)',
    shadow: '#c04bd8',
    delay: '-4.8s',
  },
  {
    num: '10',
    icon: '👑',
    chapter: 'ምዕራፍ 15–18',
    title: 'የላቀ የሀብት ሳይንስ እና የትውልድ ቅርስ (Legacy Wealth)',
    description: 'Right Use of Will፣ ትክክለኛውን ቢዝነስ መምረጥ፣ Impression of Increase እና ከንቁ ገቢ ወደ ፓሲቭ ገቢ።',
    benefit: 'ከግል ገቢ እስከ ዘላቂ የትውልድ ቅርስ',
    gradient: 'linear-gradient(135deg,#ec4899,#ff9d0a)',
    shadow: '#ec4899',
    delay: '-5.4s',
  },
];

export const CHAPTER_TABS: ChapterTabItem[] = [
  {
    id: 'intro-ch0',
    tabLabel: 'መግቢያ & ምዕራፍ 0',
    icon: '🧠',
    chapterLabel: 'INTRO & CHAPTER 0 · MIND SCIENCE',
    title: 'የንቁና ድብቁ አዕምሮ ፓራዳይም ሺፍት',
    summary:
      '«ለ6 ወራት ይህን አድርግና ውጤቱን ዕይ» ከሚለው ሳይንሳዊ ቃልኪዳን ጀምሮ፣ 95% የሕይወት ውሳኔያችንን የሚቆጣጠረውን ድብቁን አዕምሮ በተደጋጋሚነት (Repetition) እንዴት Shift እንደሚደረግ በጥልቀት ይተነትናል።',
    bullets: [
      'Conscious (5% · Beta) vs. Subconscious (95% · Alpha/Theta) vs. Superconscious',
      'ንቁ አዕምሮ ዘር ዘሪ ነው፤ ድብቁ አዕምሮ ለም መሬት ነው',
      'በ5 ሳይንሳዊ እርምጃዎች አዲስ የብልጽግና ማንነት መቅረጽ',
    ],
    chips: ['Paradigm Shift', '5% vs 95%', 'Alpha/Theta Window', '5 Repetition Steps'],
    stats: [
      { value: 95, suffix: '%', label: 'የድብቁ አዕምሮ ኃይል ድርሻ' },
      { value: 5, suffix: '', label: 'የመደጋገም ሳይንሳዊ እርምጃዎች' },
      { value: 40, suffix: 'M+', label: 'መረጃዎች በሰከንድ (Subconscious)' },
    ],
  },
  {
    id: 'ch1-6',
    tabLabel: 'ምዕራፍ 1–6 · ህግጋት',
    icon: '⚖️',
    chapterLabel: 'CHAPTERS 1–6 · FOUNDATIONAL LAWS',
    title: 'የሀብታምነት መሠረታዊ ሳይንሳዊ ህግጋት',
    summary:
      'የዋላስ ዲ. ዋትልስ መሠረታዊ ህግጋት፦ ሀብታም የመሆን መብት (ለአካል፣ ለአእምሮና ለነፍስ)፣ የውድድር አእምሮን ትቶ በፈጠራ አእምሮ መሥራት፣ የምስጋና ኃይል እና Use Value > Cash Value።',
    bullets: [
      'ዕድል ለጥቂቶች የተያዘ አይደለም (Abundance Principle)',
      'በተወሰነ መንገድ የማሰብ 4 እርምጃዎች (Picture, Purpose, Faith, Gratitude)',
      'Use Value ከ Cash Value ሲበልጥ እያንዳንዱ ግብይት ሕይወትን ያበዛል',
    ],
    chips: ['Certain Way', 'Creative Mind', 'Law of Gratitude', 'Use Value > Cash'],
    stats: [
      { value: 6, suffix: '', label: 'መሠረታዊ ምዕራፎች (Ch. 1–6)' },
      { value: 4, suffix: '', label: 'የCertain Way መሠረቶች' },
      { value: 3, suffix: '', label: 'የምስጋና ኃይሎች' },
    ],
  },
  {
    id: 'ch7-9',
    tabLabel: 'ምዕራፍ 7–9 · 6 ወርና ሒሳብ',
    icon: '🥷',
    chapterLabel: 'CHAPTERS 7–9 · MONK MODE & WEALTH MATH',
    title: 'ለ6 ወር ተሰወር፣ ውጤታማ ተግባር እና የሀብት ሒሳብ',
    summary:
      'ለ180 ቀናት ራስን ከማኅበራዊ ጫጫታ አግልሎ በ5ቱ Monk-Mode ህጎች መሥራት፣ ከንቱ ልፋትን ወደ ውጤታማ ተግባር መቀየር እና በ50/30/20 + Rule of 72 ሀብትን ማባዛት።',
    bullets: [
      '5ቱ ህጎች፦ Digital Detox፣ Circle Audit፣ 5:00 AM Rule፣ Rule of One፣ Work in Silence',
      'በየዕለቱ ገቢ የሚያመጣ 1 ዋና ተግባር (1 Revenue-Generating Task)',
      'Pay Yourself First (20–30%) እና 50/30/20 የገንዘብ ክፍፍል',
    ],
    chips: ['Monk Mode', 'Efficient Action', '50/30/20 Ledger', 'Rule of 72'],
    stats: [
      { value: 180, suffix: '', label: 'ቀን የጥልቅ ትኩረት ጉዞ' },
      { value: 5, suffix: '', label: 'Monk-Mode ህጎች' },
      { value: 4, suffix: '', label: 'የሀብት ሒሳብ ህጎች' },
    ],
  },
  {
    id: 'ch10-11',
    tabLabel: 'ምዕራፍ 10–11 · 15 & 50',
    icon: '💎',
    chapterLabel: 'CHAPTERS 10–11 · TRAPS & VEHICLES',
    title: '15 የድህነት ወጥመዶች እና 50 የሀብት መንገዶች',
    summary:
      'ሰዎችን ዕድሜ ልክ በጭንቀት የሚያቆዩ 15 አስተሳሰቦች ከሳይንሳዊ መዳኛዎቻቸው ጋር፣ እንዲሁም በ6 ወር ውስጥ ትኩረት ሰጥተህ ልትገነባቸው የምትችላቸው 50 የሀብት መንገዶች።',
    bullets: [
      'ከገንዘብ ጥላቻ እስከ Consumer Debt — 15ቱ ወጥመዶችና Antidotes',
      'W1–W25፦ ከፍተኛ ገቢ የሚያስገኙ ዲጂታል ክህሎቶችና የእውቀት ምርቶች',
      'W26–W50፦ ንግድ፣ ዓለም አቀፍ የርቀት ሥራ (USD) እና ኢንቨስትመንት',
    ],
    chips: ['15 Poverty Traps', 'Scientific Antidotes', '50 Vehicles', '5 Sectors'],
    stats: [
      { value: 15, suffix: '', label: 'የድህነት ወጥመዶች' },
      { value: 50, suffix: '', label: 'የሀብት መንገዶች (W1–W50)' },
      { value: 5, suffix: '', label: 'ዋና የኢኮኖሚ ዘርፎች' },
    ],
  },
  {
    id: 'ch12-14',
    tabLabel: 'ምዕራፍ 12–14 · ካርታና ቅጾች',
    icon: '🗺️',
    chapterLabel: 'CHAPTERS 12–14 · ROADMAP & TRACKERS',
    title: '180 ቀን ካርታ፣ 6 Printable ቅጾች እና አባሪ',
    summary:
      '«የማይለካ ነገር አያድግም!» — ቀን 1 እስከ ቀን 180 በ3 ምዕራፎች የተዘጋጀ ካርታ፣ ከ5:00 AM እስከ 9:00 PM የጊዜ ሰሌዳ፣ 6 ቅጾች፣ Glossary እና የብቃት ምስክር ወረቀት።',
    bullets: [
      'Phase 1 (ቀን 1–60) → Phase 2 (ቀን 61–120) → Phase 3 (ቀን 121–180)',
      '6 Printable Forms (01–06) ለቃልኪዳን፣ ለልማድ፣ ለሒሳብና ለግምገማ',
      '8-Point Readiness Checklist፣ Bilingual Glossary እና Certificate',
    ],
    chips: ['180-Day Map', 'Daily Schedule', '6 Trackers', 'Certificate'],
    stats: [
      { value: 3, suffix: '', label: 'የ6 ወር ዋና ምዕራፎች' },
      { value: 6, suffix: '', label: 'Printable ቅጾች' },
      { value: 8, suffix: '', label: 'Readiness ነጥቦች' },
    ],
  },
  {
    id: 'ch15-18',
    tabLabel: 'ምዕራፍ 15–18 · የላቀ ሳይንስ',
    icon: '👑',
    chapterLabel: 'CHAPTERS 15–18 · ADVANCED MASTERY',
    title: 'ራስን መግዛት፣ ትክክለኛ ቢዝነስ እና የትውልድ ቅርስ',
    summary:
      'በExpanded Master Series ውስጥ የፈቃድ ኃይልን በራስህ ላይ ብቻ መጠቀም፣ በ4 መለኪያዎች ትክክለኛውን ቢዝነስ መምረጥ፣ Impression of Increase እና ወደ ፓሲቭ ገቢ መሸጋገር።',
    bullets: [
      'Ch. 15: Right Use of Will — ሌሎችን መጫን የውድድር አእምሮ ምልክት ነው',
      'Ch. 16: አሁን ባለህ ቦታ ሳትለቅ ከቦታህ በላይ ትልቅ ሁን (Outgrow Your Place)',
      'Ch. 17–18: Impression of Increase 5 ልማዶች & 4 Pillars of Legacy Wealth',
    ],
    chips: ['Right Use of Will', 'Right Business', 'Impression of Increase', 'Legacy Wealth'],
    stats: [
      { value: 4, suffix: '', label: 'የቢዝነስ መምረጫ መለኪያዎች' },
      { value: 5, suffix: '', label: 'የእድገት ሰው ልማዶች' },
      { value: 4, suffix: '', label: 'የትውልድ ቅርስ ምሰሶዎች' },
    ],
  },
];

export const CORE_PILLARS: CorePillar[] = [
  {
    number: '0',
    titleAm: 'የአዕምሮ ሳይንስና ፓራዳይም ሺፍት',
    titleEn: 'Mind Science & Paradigm Shift',
    amharicOverview: 'የንቁ አዕምሮ (Conscious) እና የድብቁ አዕምሮ (Subconscious) ምንነት፣ ልዩነታቸው፣ የትኛውን Shift ማድረግ እንዳለብን እና በተደጋጋሚነት (Repetition) አዲስ ማንነት መቅረጽ።',
    englishDeliverable: 'Conscious vs. Subconscious Mechanics, Why Only the Subconscious Must Be Shifted & Repetition Engineering.',
    gradient: 'var(--gC)',
    accent: '#c084fc',
  },
  {
    number: '1',
    titleAm: 'የሀብታምነት ሳይንሳዊ ህግጋት',
    titleEn: 'Laws of Wealth Science',
    amharicOverview: 'ሀብት የሚፈጠረው በውድድር ሳይሆን በፈጠራ (Creation) መሆኑን፣ የአስተሳሰብ ኃይልን፣ ምስጋናን እና «በተወሰነ መንገድ» የመሥራት ሳይንስን መቆጣጠር።',
    englishDeliverable: 'Master the Exact Science of Wealth, Creative vs. Competitive Mind, Gratitude Frequency, Vision & Faith Mechanics.',
    gradient: 'var(--gB)',
    accent: '#60a5fa',
  },
  {
    number: '2',
    titleAm: 'ለ6 ወር ተሰወር ስትራቴጂ',
    titleEn: '6-Month Disappearance',
    amharicOverview: 'ከአላስፈላጊ ጫጫታ፣ ከማኅበራዊ ሚዲያ ብክነትና ከጊዜ ገዳይ ልማዶች ለ180 ቀናት ራስን በማግለል ከፍተኛ ዋጋ ያለው ክህሎትና የገቢ ሞተር መገንባት።',
    englishDeliverable: 'The 180-Day Deep Focus Protocol: Digital Detox, High-Income Skill Stacking, Energy Protection & Daily Execution.',
    gradient: 'var(--gA)',
    accent: '#ffd34d',
  },
  {
    number: '3',
    titleAm: '15 የድህነት ወጥመዶች',
    titleEn: '15 Wealth-Destroying Traps',
    amharicOverview: 'ሰዎችን ዕድሜ ልክ በፋይናንስ ጭንቀት ውስጥ የሚያቆዩ 15 አደገኛ አስተሳሰቦችና ልማዶች ከመዳኛ ሳይንሳዊ መፍትሔዎቻቸው ጋር።',
    englishDeliverable: 'Critical Warning Guide: 15 Poverty Habits & Scarcity Mindsets That Block Prosperity & Immediate Antidotes.',
    gradient: 'linear-gradient(135deg,#ff5a6e,#ec4899)',
    accent: '#ff7a8c',
  },
  {
    number: '4',
    titleAm: '50 የሀብት መንገዶችና ቅጾች',
    titleEn: '50 Vehicles & Trackers',
    amharicOverview: 'በዘመናዊ ኢኮኖሚ ሀብት የሚገነባባቸው 50 መንገዶች፣ የ6 ወር (180 ቀን) የድርጊት ካርታ፣ 6 Printable መከታተያ ቅጾች እና የምስክር ወረቀት።',
    englishDeliverable: '50 Wealth-Building Vehicles, 180-Day Transformation Roadmap, 6 Printable Trackers, Glossary & Certificate.',
    gradient: 'var(--gD)',
    accent: '#2ee6a8',
  },
  {
    number: '5',
    titleAm: 'የላቀ የሀብት ሳይንስ (ምዕራፍ 15–18)',
    titleEn: 'Advanced Wealth Mastery',
    amharicOverview: 'የፈቃድ ኃይል አጠቃቀም፣ ትክክለኛውን ቢዝነስ መምረጥ፣ የእድገት ስሜት ማስተላለፍ እና የትውልድ ቅርስ (Legacy Wealth) ግንባታ።',
    englishDeliverable: 'Right Use of Will, Getting Into the Right Business, Impression of Increase & Generational Legacy Wealth.',
    gradient: 'linear-gradient(135deg,#ec4899,#ffd34d)',
    accent: '#ffd34d',
  },
];

export const CHAPTER_INDEX: ChapterIndexEntry[] = [
  { chapter: 'መግቢያ', title: 'ሀብታም የመሆን መብትህ እና «ለ6 ወራት ይህን አድርግና ውጤቱን ዕይ» ሳይንሳዊ ቃልኪዳን', pillar: 'Introduction' },
  { chapter: 'ምዕራፍ 0', title: 'ፓራዳይም ሺፍት፣ ንቁ አዕምሮ (5%) vs. ድብቁ አዕምሮ (95%) እና በተደጋጋሚነት መቅረጽ', pillar: 'Mind Science' },
  { chapter: 'ምዕራፍ 1', title: 'ሀብታም የመሆን መብት እና የሀብታምነት ሳይንስ መኖር (The Right to Be Rich)', pillar: 'Part I · Laws' },
  { chapter: 'ምዕራፍ 2', title: 'ዕድል ለጥቂቶች ብቻ የተያዘ አይደለም (Is Opportunity Monopolized?)', pillar: 'Part I · Laws' },
  { chapter: 'ምዕራፍ 3', title: 'የመጀመሪያው መርህ፦ በተወሰነ መንገድ የማሰብ ጥበብ (Thinking in a Certain Way)', pillar: 'Part I · Laws' },
  { chapter: 'ምዕራፍ 4', title: 'ሕይወትን ማስፋፋት እና የምስጋና ህግ (Increasing Life & Law of Gratitude)', pillar: 'Part I · Laws' },
  { chapter: 'ምዕራፍ 5', title: 'የፈጠራ አእምሮ ከውድድር አእምሮ ሲነጻጸር (Creative vs. Competitive Mind)', pillar: 'Part I · Laws' },
  { chapter: 'ምዕራፍ 6', title: 'የእሴት መለዋወጥ ህግ (Use Value vs. Cash Value)', pillar: 'Part I · Laws' },
  { chapter: 'ምዕራፍ 7', title: 'ለ6 ወር ተሰወር ስትራቴጂ እና 5ቱ የመሰወር ህጎች (6-Month Monk Mode)', pillar: 'Part II · Execution' },
  { chapter: 'ምዕራፍ 8', title: 'ውጤታማ ተግባር (Efficient Action vs. Busy Work)', pillar: 'Part II · Execution' },
  { chapter: 'ምዕራፍ 9', title: 'የሀብት ሒሳብ፦ Pay Yourself First፣ 50/30/20 እና Rule of 72 (Wealth Math)', pillar: 'Part II · Execution' },
  { chapter: 'ምዕራፍ 10', title: 'ሀብትን የሚገድሉ 15 የድህነት ወጥመዶች እና ሳይንሳዊ መዳኛዎቻቸው', pillar: 'Part III · Guardrails' },
  { chapter: 'ምዕራፍ 11', title: 'በ6 ወር ውስጥ ሀብት የሚገነባባቸው 50 መንገዶች (50 Wealth Vehicles)', pillar: 'Part IV · Vehicles' },
  { chapter: 'ምዕራፍ 12', title: 'የ6 ወር (180 ቀን) የለውጥ ካርታ እና ዕለታዊ የጊዜ ሰሌዳ', pillar: 'Part IV · Roadmap' },
  { chapter: 'ምዕራፍ 13', title: '6 Printable የሀብት፣ የልማድ እና የፋይናንስ መከታተያ ቅጾች (Forms 01–06)', pillar: 'Part IV · Trackers' },
  { chapter: 'ምዕራፍ 14 & አባሪ', title: 'የ6 ወር ዝግጁነት ፈተና (8 ነጥቦች)፣ ቃላት መፍቻ እና የብቃት ምስክር ወረቀት', pillar: 'Appendix' },
  { chapter: 'ምዕራፍ 15', title: 'የራስ-ፈቃድ አጠቃቀም (The Right Use of Will)', pillar: 'Part V · Advanced' },
  { chapter: 'ምዕራፍ 16', title: 'ትክክለኛውን ቢዝነስ መምረጥ (Getting Into the Right Business)', pillar: 'Part V · Advanced' },
  { chapter: 'ምዕራፍ 17', title: 'የእድገት ስሜት ማስተላለፍ (The Impression of Increase)', pillar: 'Part V · Advanced' },
  { chapter: 'ምዕራፍ 18', title: 'ከ6 ወር በኋላ፦ ዘላቂ ብልጽግና እና የትውልድ ቅርስ (Legacy Wealth)', pillar: 'Part V · Advanced' },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: 'ምዕራፍ 1 · ወር 1 እና 2',
    days: 'ቀን 1 – 60',
    titleEn: 'Purge & Foundation (ማጽዳትና መሠረት መጣል)',
    objective: 'አእምሮን ማደስ፣ ከጫጫታ መሰወር እና 1 ከፍተኛ ገቢ የሚያስገኝ ክህሎት/ሞዴል መገንባት።',
    actions: [
      'የ6 ወር የመሰወር ውል ፈርም፤ ትኩረት የሚሰርቁ አፖችንና ጓደኞችን ቀንስ።',
      'የራዕይ ምስልህን (Clear Mental Picture) ጻፍና በየቀኑ ጠዋት/ማታ አንብበው።',
      'ከ50ዎቹ የሀብት መንገዶች 1 ብቻ ምረጥና በቀን 3 ሰዓት በጥልቀት ተማር/ገንባ።',
      'የመጀመሪያውን ቀላል ናሙና (MVP) ሠርተህ ለገበያ አቅርብ።',
    ],
    progress: 33,
  },
  {
    phase: 'ምዕራፍ 2 · ወር 3 እና 4',
    days: 'ቀን 61 – 120',
    titleEn: 'Traction & Cash Flow (ገቢ ማመንጨትና ማሳደግ)',
    objective: 'የመጀመሪያ ደንበኞችን ማግኘት፣ የእሴት መለዋወጥ ህግን መተግበር እና ቁጠባ መጀመር።',
    actions: [
      'በየቀኑ ቢያንስ 10 አዳዲስ ደንበኞችን ወይም ገዢዎችን አነጋግር (Outreach)።',
      'ለእያንዳንዱ ደንበኛ ከሚከፍለው ገንዘብ በላይ እሴት (Use Value) ስጥ።',
      'የ50/30/20 የሀብት ሒሳብን ተግብር፤ 30% ገቢህን መልሰህ ሥራው ላይ አውል።',
      'የደንበኞችን ግብረ-መልስ ሰብስብና ዋጋህን እና ጥራትህን አሻሽል።',
    ],
    progress: 67,
  },
  {
    phase: 'ምዕራፍ 3 · ወር 5 እና 6',
    days: 'ቀን 121 – 180',
    titleEn: 'Systemize & Multiply (ሲስተም እና ብዜት)',
    objective: 'የገቢ ምንጩን ወደ ቋሚ ሲስተም መቀየር፣ ሁለተኛ የገቢ መስመር መክፈትና ውጤቱን ማሳየት።',
    actions: [
      'ተደጋጋሚ ሥራዎችን በSOP እና በቴክኖሎጂ (AI/Sheets) አቀናጅ።',
      'ከተረጋገጠው ትርፍህ ላይ ሁለተኛ ተጨማሪ የገቢ ምንጭ (Asset) ጀምር።',
      'የ180 ቀን የፋይናንስና የግል እድገት ግምገማ አድርግ።',
      'በቀን 181 ከመሰወር ወጥተህ አዲሱን ማንነትህንና ውጤትህን ለዓለም አሳይ!',
    ],
    progress: 100,
  },
];

export const MONK_MODE_RULES: MonkRule[] = [
  {
    num: '1',
    title: 'የዲጂታል ጾም (Digital Detox)',
    ordinary: 'በቀን 4+ ሰዓት TikTok/Reels እና ከንቱ ዜና ማየት።',
    monkMode: 'ማኅበራዊ ሚዲያን ለመዝናኛ ሳይሆን ለመማርና ለመሸጥ ብቻ መጠቀም።',
  },
  {
    num: '2',
    title: 'የጓደኞች ማጣሪያ (Circle Audit)',
    ordinary: 'ስለ ድህነት፣ ስለ ኑሮ ውድነትና ስለ ሌሎች ሰዎች ከሚያወሩ ጋር መዋል።',
    monkMode: 'ራዕይ ካላቸው ሰዎች፣ ከመጻሕፍት እና ከመምህራን ጋር ብቻ መገናኘት።',
  },
  {
    num: '3',
    title: 'የንጋት መርህ (5:00 AM Rule)',
    ordinary: 'ከእንቅልፍ ነቅቶ ወዲያው ስልክ መነካካት እና በመቸኮል መውጣት።',
    monkMode: 'ከሁሉ ቀድሞ 11:00 (5:00 AM) ተነስቶ ምስጋና፣ ራዕይና ጥልቅ ሥራ መሥራት።',
  },
  {
    num: '4',
    title: 'የ1 ክህሎት እና 1 ፕሮጀክት ህግ (Rule of One)',
    ordinary: 'በየሳምንቱ ሀሳብ መቀያየር (Shiny Object Syndrome)።',
    monkMode: 'አንድ ከፍተኛ ገቢ የሚያስገኝ ክህሎት ወይም ቢዝነስ መርጦ ለ6 ወር ሙሉ ጉልበት መስጠት።',
  },
  {
    num: '5',
    title: 'የዝምታ ተግባር (Work in Silence)',
    ordinary: 'ገና ያልጀመርከውን ዕቅድ ለሁሉም ሰው ማውራትና መፎከር።',
    monkMode: 'በዝምታ ጠንክረህ መሥራትና ከ6 ወር በኋላ ውጤትህ ራሱ እንዲናገር ማድረግ።',
  },
];

export const DAILY_SCHEDULE: DailyScheduleBlock[] = [
  {
    timeAm: '11:00 – 12:30 ጠዋት',
    timeEn: '5:00 – 6:30 AM',
    protocol: 'ንቃት፣ የምስጋና ጸሎት/ማሰላሰል፣ የራዕይ ንባብ እና 30 ደቂቃ የአካል ብቃት እንቅስቃሴ።',
    purpose: 'ድብቁን አእምሮ በፈጠራ እና በምስጋና ድግግሞሽ ላይ ማስተካከል።',
  },
  {
    timeAm: '12:30 – 3:30 ጠዋት',
    timeEn: '6:30 – 9:30 AM',
    protocol: 'ጥልቅ ሥራ (Deep Work Block 1)፦ ያለ ስልክ እና ያለ ኢንተርኔት መዘናጋት ዋናውን ፕሮጀክት መሥራት።',
    purpose: 'የቀኑን ከፍተኛ የአእምሮ ጉልበት ለሀብት ግንባታ መጠቀም።',
  },
  {
    timeAm: '3:30 – 10:30 ቀን',
    timeEn: '9:30 AM – 4:30 PM',
    protocol: 'ውጤታማ ተግባር (Efficient Action)፦ ሽያጭ፣ ደንበኛ ማነጋገር፣ ምርት ማቅረብ ወይም መደበኛ ሥራን በላቀ ብቃት መሥራት።',
    purpose: 'ከገንዘብ በላይ እሴት በመስጠት ገቢን ማመንጨት።',
  },
  {
    timeAm: '11:00 – 1:00 ምሽት',
    timeEn: '5:00 – 7:00 PM',
    protocol: 'ክህሎት መገንባት (Skill Stacking)፦ መጽሐፍ ማንበብ፣ ኮርስ መማር እና የገበያ ጥናት ማድረግ።',
    purpose: 'የእውቀት እና የገቢ አቅምን በየዕለቱ ማሳደግ።',
  },
  {
    timeAm: '2:00 – 3:00 ምሽት',
    timeEn: '8:00 – 9:00 PM',
    protocol: 'የዕለቱን ገቢና ወጪ መመዝገብ፣ የቀኑን ስኬት መገምገም እና የነገውን 3 ዋና ግቦች መጻፍ።',
    purpose: 'የሀብት ሒሳብን መቆጣጠርና ለነገ ዝግጁ መሆን።',
  },
];

export const POVERTY_TRAPS: PovertyTrap[] = [
  {
    num: '01',
    trap: '«ገንዘብ የክፋት ሁሉ ሥር ነው» ብሎ ማመን — ንቃተ-ህሊናህ ገንዘብን እንደ መጥፎ ነገር ካየው ወደ አንተ እንዳይመጣ ይገፋዋል።',
    antidote: 'ገንዘብ መልካም ነገር ለማድረግ የሚያስችል የተቀደሰ መሣሪያ መሆኑን እመን።',
  },
  {
    num: '02',
    trap: 'የኑሮ ደረጃ ማባከን (Lifestyle Inflation) — ገቢ ሲጨምር ሳይቆጥቡ ውድ ልብስ፣ ውድ ስልክና ግብዣ መጨመር።',
    antidote: 'ለ6 ወር ተሰወር፤ ሀብታም ከመምሰል ይልቅ በእውነት ሀብታም መሆንን ምረጥ።',
  },
  {
    num: '03',
    trap: 'መንግሥትን፣ ቤተሰብንና ኢኮኖሚውን መውቀስ — ተጠያቂነትን ወደ ውጭ መግፋት የራስህን የመለወጥ ኃይል ይገድላል።',
    antidote: '«የሕይወቴ ሙሉ ኃላፊ እኔው ነኝ» በልና መፍትሔውን በራስህ እጅ ውሰድ።',
  },
  {
    num: '04',
    trap: 'ነፃ መዝናኛና ርካሽ ዶፓሚን (Cheap Dopamine) — በቀን 4 ሰዓት አጫጭር ቪዲዮዎችን በማየት አእምሮን ማደንዘዝ።',
    antidote: 'የማኅበራዊ ሚዲያ አፖችን ሰርዝ ወይም ሰዓት ገድብ፤ ተመልካች ሳትሆን ፈጣሪ ሁን።',
  },
  {
    num: '05',
    trap: 'አንድ የገቢ ምንጭ ብቻ መታመን (Single Income) — ደመወዝ ወይም አንድ ሱቅ ቢቆም ሙሉ ሕይወት አደጋ ላይ ይወድቃል።',
    antidote: 'በትርፍ ሰዓትህ ሁለተኛ እና ሦስተኛ የገቢ ምንጭ (Side Hustle) ገንባ።',
  },
  {
    num: '06',
    trap: 'ለመማርና ለራስ እድገት ገንዘብ አለማውጣት — ለምግብና ለመዝናኛ ሺዎች እያወጡ ለመጽሐፍና ለኮርስ መሰሰት።',
    antidote: 'ከገቢህ 10% በየወሩ ለመጻሕፍት፣ ለሥልጠና እና ለአዳዲስ ክህሎቶች አውል።',
  },
  {
    num: '07',
    trap: 'የፍጆታ ብድር (Consumer Debt) — ገቢ ለማያስገኝ ዕቃ ወይም ለድግስ በወለድ መበደር።',
    antidote: 'ብድር የሚወሰደው የተረጋገጠ ገቢ የሚያስገኝ ንብረት ለማሳደግ ብቻ ነው።',
  },
  {
    num: '08',
    trap: 'መዘግየት እና «ነገ እጀምራለሁ» ማለት — ፍጹም ሁኔታን እየጠበቁ ዓመታትን በባዶ ማሳለፍ።',
    antidote: 'የ5 ሰከንድ ህግን ተጠቀም፤ ሀሳቡ ሲመጣ ወዲያውኑ የመጀመሪያውን እርምጃ ውሰድ።',
  },
  {
    num: '09',
    trap: 'የሀብታሞችን ስኬት መቅናትና ማማት — የምትቀናበትንና የምትጠላውን ነገር ፈጽሞ ወደ ራስህ መሳብ አትችልም።',
    antidote: 'ስኬታማ ሰዎችን ስታይ ደስ ይበልህ፤ ባርካቸው እና ከእነሱ ተማር።',
  },
  {
    num: '10',
    trap: 'የገንዘብ መዝገብ አለመያዝ (Financial Blindness) — በወር ስንት እንደገባና የት እንደወጣ አለማወቅ።',
    antidote: 'እያንዳንዷን ገቢ እና ወጪ በየቀኑ በመዝገብ ወይም በExcel ተቆጣጠር።',
  },
  {
    num: '11',
    trap: 'በአንድ ሌሊት ሀብታም የመሆን ቁማር — በውርርድ (Betting) እና በአቋራጭ ገንዘብ ለማግኘት መሞከር።',
    antidote: 'ቁማርን ሙሉ በሙሉ ተው፤ እውነተኛ ሀብት በእሴት ፈጠራ እና በሳይንስ ይገነባል።',
  },
  {
    num: '12',
    trap: 'የጤና እና የእንቅልፍ መጓደል — ገንዘብ ለማግኘት ጤናን ማጥፋት፤ በኋላ ጤናን ለመመለስ ገንዘቡን ማጥፋት።',
    antidote: 'በቀን 7 ሰዓት እንቅልፍ፣ ንጹሕ ውሃ እና 30 ደቂቃ የአካል ብቃት እንቅስቃሴ አድርግ።',
  },
  {
    num: '13',
    trap: 'መሸጥንና ማስተዋወቅን መፍራት (Fear of Selling) — «ሰው ምን ይለኛል?» በሚል ፍርሃት ምርትህንና እውቀትህን አለማቅረብ።',
    antidote: 'መሸጥ ማለት ሰዎችን መርዳት ነው፤ በኩራትና በእምነት መፍትሔህን አቅርብ።',
  },
  {
    num: '14',
    trap: 'ያለ ዓላማ ጊዜን ለሰዎች ማባከን — ለሁሉም ሰው ጥሪ «እሺ» እያሉ የራስን ራዕይ መርሳት።',
    antidote: 'ለ6 ወራት «አይሆንም (No)» ማለትን ተማር፤ ጊዜህ ከወርቅ በላይ ውድ ነው።',
  },
  {
    num: '15',
    trap: 'በትንሽ ስኬት መርካትና ማቆም — ትንሽ ገንዘብ ሲገኝ ትጋትን መቀነስና ወደ ድሮ ልማድ መመለስ።',
    antidote: 'ስኬትን እንደ መነሻ እንጂ እንደ መጨረሻ አትቁጠረው፤ በየ6 ወሩ አዲስ ግብ አስቀምጥ።',
  },
];

export const WEALTH_VEHICLE_CATEGORIES = [
  { id: 'all', label: 'ሁሉም (50)' },
  { id: 'digital', label: 'ዲጂታል ክህሎት (W1–W10)' },
  { id: 'knowledge', label: 'የእውቀት ምርቶች (W11–W25)' },
  { id: 'commerce', label: 'ንግድና ብራንድ (W26–W35)' },
  { id: 'remote', label: 'የርቀት ሥራና አገልግሎት (W36–W45)' },
  { id: 'investing', label: 'ቴክና ኢንቨስትመንት (W46–W50)' },
] as const;

export const WEALTH_VEHICLES: WealthVehicle[] = [
  { id: 'W1', title: 'AI Automation & Prompt Engineering', executionPath: 'ለንግድ ድርጅቶችና ለባለሙያዎች ሥራቸውን በAI የሚያፋጥኑ ሲስተሞችን መገንባት።', category: 'digital', categoryLabel: 'ዲጂታል ክህሎት' },
  { id: 'W2', title: 'High-Converting Copywriting (የሽያጭ ጽሑፍ)', executionPath: 'ለድርጅቶች ማስታወቂያ፣ የሽያጭ ገጽ እና የTelegram/TikTok ጽሑፎችን በመጻፍ መከፈል።', category: 'digital', categoryLabel: 'ዲጂታል ክህሎት' },
  { id: 'W3', title: 'Short-Form Video Editing (TikTok / Reels / Shorts)', executionPath: 'ለይዘት ፈጣሪዎችና ለቢዝነሶች ትኩረት የሚስቡ አጫጭር ቪዲዮዎችን በማዘጋጀት ወርሃዊ ኮንትራት መያዝ።', category: 'digital', categoryLabel: 'ዲጂታል ክህሎት' },
  { id: 'W4', title: 'Web & Landing Page Design (No-Code / AI)', executionPath: 'በዘመናዊ መሣሪያዎች ለንግድ ድርጅቶች ፈጣን ድረ-ገጽ እና የኦንላይን መሸጫ ገጽ መገንባት።', category: 'digital', categoryLabel: 'ዲጂታል ክህሎት' },
  { id: 'W5', title: 'Digital Marketing & Paid Ads Management', executionPath: 'የድርጅቶችን ማስታወቂያ በትክክለኛ ኢላማ በማስተዳደር ሽያጫቸውን ማሳደግና ኮሚሽን መቀበል።', category: 'digital', categoryLabel: 'ዲጂታል ክህሎት' },
  { id: 'W6', title: 'Graphic Design & Brand Identity Studio', executionPath: 'ለአዳዲስ ንግዶች ሎጎ፣ ማሸጊያ (Packaging) እና የማኅበራዊ ሚዲያ ዲዛይን ማዘጋጀት።', category: 'digital', categoryLabel: 'ዲጂታል ክህሎት' },
  { id: 'W7', title: 'B2B Sales Closing (High-Ticket Sales)', executionPath: 'የትላልቅ ኩባንያዎችን ምርትና አገልግሎት በመሸጥ ከእያንዳንዱ ሽያጭ ከፍተኛ ኮሚሽን ማግኘት።', category: 'digital', categoryLabel: 'ዲጂታል ክህሎት' },
  { id: 'W8', title: 'Financial Modeling & Excel/Sheets Architecture', executionPath: 'ለነጋዴዎች የገቢ፣ ወጪ፣ ትርፍ እና የክምችት መቆጣጠሪያ ሲስተም በExcel መሥራት።', category: 'digital', categoryLabel: 'ዲጂታል ክህሎት' },
  { id: 'W9', title: 'Data Analysis & Business Intelligence', executionPath: 'የድርጅቶችን መረጃ በመተንተን ትርፋቸውን የሚያሳድጉ ውሳኔዎችን እንዲወስኑ ማማከር።', category: 'digital', categoryLabel: 'ዲጂታል ክህሎት' },
  { id: 'W10', title: 'UI/UX & Mobile App Prototyping', executionPath: 'ለቴክኖሎጂ Startups የመተግበሪያዎችን (Apps) ገጽታ እና አጠቃቀም ዲዛይን ማድረግ።', category: 'digital', categoryLabel: 'ዲጂታል ክህሎት' },

  { id: 'W11', title: 'ተግባራዊ eBooks መጻፍና መሸጥ', executionPath: 'በአማርኛ እና እንግሊዝኛ ችግር ፈቺ መጻሕፍትን አዘጋጅቶ በኦንላይን ያለ ክምችት ወጪ ለሺዎች መሸጥ።', category: 'knowledge', categoryLabel: 'የእውቀት ምርቶች' },
  { id: 'W12', title: 'የኦንላይን ቪዲዮ ኮርሶች (Online Courses)', executionPath: 'የምታውቀውን ሙያ በቪዲዮ ቀርጸህ በTelegram ወይም በድረ-ገጽ 24 ሰዓት እንዲሸጥ ማድረግ።', category: 'knowledge', categoryLabel: 'የእውቀት ምርቶች' },
  { id: 'W13', title: 'የሚከፈልበት የማኅበረሰብ ቡድን (Paid Membership)', executionPath: 'ለተማሪዎች፣ ለነጋዴዎች ወይም ለባለሙያዎች በወርሃዊ ክፍያ የሚማሩበት ልዩ መድረክ መፍጠር።', category: 'knowledge', categoryLabel: 'የእውቀት ምርቶች' },
  { id: 'W14', title: 'ዲጂታል ቅጾች (Notion / Excel / Canva Kits)', executionPath: 'ሰዎች ጊዜ እንዲቆጥቡ የሚያግዙ ዝግጁ የዕቅድ፣ የሂሳብ እና የዲዛይን ቅጾችን መሸጥ።', category: 'knowledge', categoryLabel: 'የእውቀት ምርቶች' },
  { id: 'W15', title: 'ትምህርታዊ YouTube / TikTok ቻናል', executionPath: 'ጠቃሚ እውቀት በማካፈል ተከታይ መገንባትና በማስታወቂያ፣ በስፖንሰርሺፕ እና በራስ ምርት ገቢ ማግኘት።', category: 'knowledge', categoryLabel: 'የእውቀት ምርቶች' },
  { id: 'W16', title: 'የግል ማማከር (1-on-1 Consulting & Coaching)', executionPath: 'በቢዝነስ፣ በፋይናንስ፣ በጤና ወይም በሙያ እድገት ዙሪያ ለግለሰቦች የግል ምክር መስጠት።', category: 'knowledge', categoryLabel: 'የእውቀት ምርቶች' },
  { id: 'W17', title: 'የቋንቋና ክህሎት አስጠኚነት (Amharic / English / Tech)', executionPath: 'ለዲያስፖራ ልጆች አማርኛ ወይም ለሀገር ውስጥ ተማሪዎች እንግሊዝኛና ኮምፒውተር በኦንላይን ማስተማር።', category: 'knowledge', categoryLabel: 'የእውቀት ምርቶች' },
  { id: 'W18', title: 'የብሔራዊ ፈተና እና የስኮላርሺፕ መመሪያ ጥቅል', executionPath: 'ተማሪዎች ፈተና እንዲያልፉና የውጭ ዕድል እንዲያገኙ የሚያግዙ የተደራጁ ማስታወሻዎችን መሸጥ።', category: 'knowledge', categoryLabel: 'የእውቀት ምርቶች' },
  { id: 'W19', title: 'የCV፣ Cover Letter እና LinkedIn ማሻሻያ', executionPath: 'ሥራ ፈላጊዎች ዓለም አቀፍ የርቀት ሥራ (Remote Jobs) እንዲያገኙ ፕሮፋይላቸውን ማዘጋጀት።', category: 'knowledge', categoryLabel: 'የእውቀት ምርቶች' },
  { id: 'W20', title: 'የጨረታ እና የፕሮጀክት ፕሮፖዛል አጻጻፍ', executionPath: 'ለንግድ ድርጅቶችና ለመንግሥታዊ ያልሆኑ ተቋማት ሙያዊ ፕሮፖዛል በመጻፍ ከፍተኛ ክፍያ ማግኘት።', category: 'knowledge', categoryLabel: 'የእውቀት ምርቶች' },
  { id: 'W21', title: 'የቢዝነስ ዕቅድ እና የአዋጭነት ጥናት ዝግጅት', executionPath: 'ለባንክ ብድርና ለባለሀብቶች የሚቀርብ የተሟላ የቢዝነስ ፕላን በማዘጋጀት መከፈል።', category: 'knowledge', categoryLabel: 'የእውቀት ምርቶች' },
  { id: 'W22', title: 'የሳምንታዊ ገበያና ኢንቨስትመንት ጋዜጣ (Newsletter)', executionPath: 'የተጣራ የቢዝነስ፣ የጨረታ እና የፋይናንስ መረጃ ለተመዝጋቢዎች በወርሃዊ ክፍያ ማቅረብ።', category: 'knowledge', categoryLabel: 'የእውቀት ምርቶች' },
  { id: 'W23', title: 'የልጆች መማሪያ መጻሕፍት እና Flashcards', executionPath: 'ለልጆች አእምሮ እድገት የሚረዱ ባለሁለት ቋንቋ መማሪያ ካርዶችን አሳትሞ መሸጥ።', category: 'knowledge', categoryLabel: 'የእውቀት ምርቶች' },
  { id: 'W24', title: 'የድርጅቶች የአሠራር መመሪያ (SOP Manual Kit)', executionPath: 'አዳዲስ ንግዶች ሠራተኞቻቸውን የሚያሰለጥኑበት ዝግጁ የአሠራር መመሪያ ማዘጋጀት።', category: 'knowledge', categoryLabel: 'የእውቀት ምርቶች' },
  { id: 'W25', title: 'የኦዲዮ መጻሕፍት እና ፖድካስት ፕሮዳክሽን', executionPath: 'ታዋቂ መጻሕፍትን ወደ ድምፅ በመቀየር ወይም ለሌሎች ፖድካስት በማቀናበር ገቢ መፍጠር።', category: 'knowledge', categoryLabel: 'የእውቀት ምርቶች' },

  { id: 'W26', title: 'E-Commerce Niche Store (ያለ ሱቅ ኪራይ)', executionPath: 'በTikTok እና Telegram አንድ የተወሰነ ችግር የሚፈቱ ምርቶችን በቀጥታ ዴሊቨሪ መሸጥ።', category: 'commerce', categoryLabel: 'ንግድና ብራንድ' },
  { id: 'W27', title: 'Branded Specialty Foods (ቡና፣ ማር፣ ቅመማ ቅመም)', executionPath: 'ጥራት ያለው የሀገር ውስጥ ምርት በንጹሕ ማሸጊያና በራስህ ብራንድ አዘጋጅቶ መሸጥ።', category: 'commerce', categoryLabel: 'ንግድና ብራንድ' },
  { id: 'W28', title: 'Office Meal & Healthy Snack Subscription', executionPath: 'ለቢሮ ሠራተኞች በወርሃዊ ኮንትራት ጤናማ ቁርስና ምሳ በሰዓቱ ማቅረብ።', category: 'commerce', categoryLabel: 'ንግድና ብራንድ' },
  { id: 'W29', title: 'B2B Corporate Merch & Uniform Printing', executionPath: 'ለድርጅቶች፣ ለትምህርት ቤቶችና ለክለቦች ቲሸርት፣ ኮፍያና ዩኒፎርም በቅድመ-ክፍያ ማተም።', category: 'commerce', categoryLabel: 'ንግድና ብራንድ' },
  { id: 'W30', title: 'Natural Organic Skin & Hair Care Brand', executionPath: 'ከተፈጥሮ ግብዓቶች የተዘጋጁ የቆዳና የፀጉር እንክብካቤ ምርቶችን በብራንድ ማቅረብ።', category: 'commerce', categoryLabel: 'ንግድና ብራንድ' },
  { id: 'W31', title: 'Curated Corporate & Event Gift Boxes', executionPath: 'ለበዓላት፣ ለሠርግና ለድርጅቶች ልዩ የስጦታ ሳጥኖችን አቀናጅቶ በከፍተኛ ትርፍ መሸጥ።', category: 'commerce', categoryLabel: 'ንግድና ብራንድ' },
  { id: 'W32', title: 'Eco-Friendly Packaging & Paper Bags', executionPath: 'ለካፌዎች፣ ለዳቦ ቤቶችና ለሱቆች ሎጎ ያለበት የማሸጊያ ቦርሳ ማቅረብ።', category: 'commerce', categoryLabel: 'ንግድና ብራንድ' },
  { id: 'W33', title: 'Affiliate Marketing & Referral Partnerships', executionPath: 'የታመኑ ኩባንያዎችን ምርት በማስተዋወቅ ከእያንዳንዱ ሽያጭ ኮሚሽን መሰብሰብ።', category: 'commerce', categoryLabel: 'ንግድና ብራንድ' },
  { id: 'W34', title: 'Digital Brokerage & Deal Making (የንብረት ማገናኘት)', executionPath: 'ገዢና ሻጭን በሙያዊ ታማኝነት በማገናኘት ከትላልቅ ግብይቶች ኮሚሽን ማግኘት።', category: 'commerce', categoryLabel: 'ንግድና ብራንድ' },
  { id: 'W35', title: 'Subscription Box Business (ወርሃዊ ጥቅል)', executionPath: 'ለመጽሐፍ አንባቢዎች፣ ለእናቶች ወይም ለቢሮዎች በየወሩ የሚላክ ልዩ ጥቅል መፍጠር።', category: 'commerce', categoryLabel: 'ንግድና ብራንድ' },

  { id: 'W36', title: 'Upwork & Fiverr Global Freelancing (USD)', executionPath: 'በዓለም አቀፍ መድረኮች ላይ ችሎታህን በመሸጥ በዶላር (USD) ገቢ ማግኘት።', category: 'remote', categoryLabel: 'የርቀት ሥራና አገልግሎት' },
  { id: 'W37', title: 'Remote Virtual Assistant (የርቀት ረዳት)', executionPath: 'ለውጭ ሀገር ሥራ ፈጣሪዎች ኢሜይል፣ ቀጠሮ እና አስተዳደራዊ ሥራዎችን ከቤት ሆኖ መሥራት።', category: 'remote', categoryLabel: 'የርቀት ሥራና አገልግሎት' },
  { id: 'W38', title: 'AI Data Localization & Amharic Translation', executionPath: 'ለዓለም አቀፍ የቴክኖሎጂ ኩባንያዎች የአማርኛ ቋንቋ ትርጉምና የAI ማሰልጠኛ ሥራ መሥራት።', category: 'remote', categoryLabel: 'የርቀት ሥራና አገልግሎት' },
  { id: 'W39', title: 'Social Media Inbox & Customer Support Agency', executionPath: 'የንግድ ድርጅቶችን Telegram/WhatsApp መልዕክቶች በመመለስ ሽያጫቸውን ማሳደግ።', category: 'remote', categoryLabel: 'የርቀት ሥራና አገልግሎት' },
  { id: 'W40', title: 'Diaspora Property & Project Concierge', executionPath: 'በውጭ ለሚኖሩ ኢትዮጵያውያን የግንባታ፣ የሰነድ እና የቤተሰብ ጉዳዮችን በታማኝነት ማስፈጸም።', category: 'remote', categoryLabel: 'የርቀት ሥራና አገልግሎት' },
  { id: 'W41', title: 'Mobile Deep Cleaning & Sanitization Service', executionPath: 'ያለ ሱቅ ኪራይ በተንቀሳቃሽ ማሽን የቢሮዎችንና የመኖሪያ ቤቶችን ጽዳት መሥራት።', category: 'remote', categoryLabel: 'የርቀት ሥራና አገልግሎት' },
  { id: 'W42', title: 'On-Demand Home Maintenance Network', executionPath: 'የኤሌክትሪክ፣ የቧንቧ እና የዕቃ ጥገና ባለሙያዎችን አደራጅቶ አገልግሎት ማቅረብ።', category: 'remote', categoryLabel: 'የርቀት ሥራና አገልግሎት' },
  { id: 'W43', title: 'Solar & Backup Power Solutions', executionPath: 'ለቢሮዎችና ለቤቶች የመብራት መቆራረጥን የሚፈታ የባክአፕ ኃይል ሲስተም መግጠም።', category: 'remote', categoryLabel: 'የርቀት ሥራና አገልግሎት' },
  { id: 'W44', title: 'Mobile Car Detailing (ተንቀሳቃሽ የመኪና ማጠብ)', executionPath: 'ቢሮና መኖሪያ ቤት ድረስ በመሄድ መኪና ማጠብና ፖሊሽ ማድረግ።', category: 'remote', categoryLabel: 'የርቀት ሥራና አገልግሎት' },
  { id: 'W45', title: 'Vetted Home Tutoring Agency (የአስጠኚዎች ማዕከል)', executionPath: 'ብቁ አስጠኚዎችን ከወላጆች ጋር በማገናኘት ወርሃዊ የአገልግሎት ኮሚሽን መቀበል።', category: 'remote', categoryLabel: 'የርቀት ሥራና አገልግሎት' },

  { id: 'W46', title: 'Micro-SaaS (አነስተኛ የንግድ ሶፍትዌር)', executionPath: 'ለፋርማሲዎች፣ ለትምህርት ቤቶች ወይም ለሱቆች ቀላል የክምችትና የክፍያ መቆጣጠሪያ አፕ መሥራት።', category: 'investing', categoryLabel: 'ቴክና ኢንቨስትመንት' },
  { id: 'W47', title: 'Dividend Stocks & Capital Market Investing', executionPath: 'ከቁጠባህ ላይ ትርፍ የሚያስገኙ ታማኝ አክሲዮኖችን እና የካፒታል ገበያ ንብረቶችን መግዛት።', category: 'investing', categoryLabel: 'ቴክና ኢንቨስትመንት' },
  { id: 'W48', title: 'Real Estate Land Banking & Co-Investing', executionPath: 'በማደግ ላይ ባሉ አካባቢዎች መሬት ወይም ንብረት በጋራ ገዝቶ ዋጋው ሲጨምር ማሳደግ።', category: 'investing', categoryLabel: 'ቴክና ኢንቨስትመንት' },
  { id: 'W49', title: 'Equipment Leasing (የመሣሪያዎች ኪራይ)', executionPath: 'የካሜራ፣ የድምፅ፣ የኮንስትራክሽን ወይም የዝግጅት መሣሪያዎችን ገዝቶ በቀን ማከራየት።', category: 'investing', categoryLabel: 'ቴክና ኢንቨስትመንት' },
  { id: 'W50', title: 'Intellectual Property & Licensing (የአእምሮ ንብረት)', executionPath: 'የራስህን ሶፍትዌር፣ ዲዛይን፣ መጽሐፍ ወይም ሲስተም ፈጥረህ ለሌሎች በፈቃድ (License) ማከራየት።', category: 'investing', categoryLabel: 'ቴክና ኢንቨስትመንት' },
];

export const PRINTABLE_TRACKERS: PrintableTracker[] = [
  {
    num: '01',
    icon: '📜',
    title: '6-Month Disappearance Contract',
    titleAm: 'የ6 ወር የመሰወር እና የራዕይ ቃልኪዳን ውል',
    description: 'የ6 ወር የገቢ ግብህን፣ የምትገነባውን ክህሎት እና የምታቆማቸውን 3 ጊዜ ገዳይ ልማዶች በፊርማ የምታረጋግጥበት ውል።',
    gradient: 'var(--gB)',
    shadow: '#6b7cff',
    delay: '0s',
    bars: [0.92, 0.65, 0.78],
  },
  {
    num: '02',
    icon: '📆',
    title: '30-Day Monk-Mode Habit Tracker',
    titleAm: 'የ30 ቀን የመሰወር ልማድ መከታተያ',
    description: 'የማለዳ ራዕይና ምስጋና፣ No Scrolling፣ 3 ሰዓት Deep Focus፣ 1 ሰዓት ንባብ እና 30 ደቂቃ ስፖርት በ4 ሳምንት።',
    gradient: 'var(--gA)',
    shadow: '#ff9d0a',
    delay: '-0.8s',
    bars: [0.75, 0.95, 0.6],
  },
  {
    num: '03',
    icon: '💰',
    title: 'Monthly Wealth Math Ledger (50/30/20)',
    titleAm: 'የ50/30/20 የሀብት ሒሳብ መከታተያ',
    description: '50% ለኑሮ ወጪ (Essentials)፣ 30% ለሀብትና ኢንቨስትመንት (Assets)፣ 20% ለመጠባበቂያና ልግስና በየወሩ።',
    gradient: 'var(--gD)',
    shadow: '#22d3a8',
    delay: '-1.6s',
    bars: [0.85, 0.55, 0.8],
  },
  {
    num: '04',
    icon: '⚡',
    title: 'Daily Efficient Action Log',
    titleAm: 'የዕለታዊ ውጤታማ ተግባር እና እሴት መለኪያ',
    description: 'የዛሬውን 1 ዋና ገቢ አምጪ ተግባር (Core Action)፣ ለሰዎች የሰጠኸውን እሴት እና የተገኘውን ውጤት መመዝገቢያ።',
    gradient: 'var(--gC)',
    shadow: '#c04bd8',
    delay: '-2.4s',
    bars: [0.65, 0.85, 0.92],
  },
  {
    num: '05',
    icon: '⚖️',
    title: 'Wealth Vehicle Scorecard (/40)',
    titleAm: 'ከ50ዎቹ የሀብት መንገዶች መምረጫ ሚዛን',
    description: 'አማራጮችህን በ4 መለኪያዎች (የገበያ ፍላጎት፣ ካፒታል/ክህሎት፣ የትርፍ ህዳግ፣ የመባዛት አቅም) ከ40 ነጥብ መመዘኛ።',
    gradient: 'linear-gradient(135deg,#38bdf8,#3b82f6)',
    shadow: '#38a8f8',
    delay: '-3.2s',
    bars: [0.58, 0.78, 0.96],
  },
  {
    num: '06',
    icon: '🏁',
    title: '180-Day Milestone Tracker',
    titleAm: 'የ180 ቀን የ6 ወር ስኬት መለኪያ',
    description: 'ከወር 1 (Purge & Skill) እስከ ወር 6 (Systemize & Legacy) ግቦችህን በቁጥር የምትከታተልበት የመጨረሻ ቅጽ።',
    gradient: 'linear-gradient(135deg,#ec4899,#ff9d0a)',
    shadow: '#ec4899',
    delay: '-4.0s',
    bars: [0.95, 0.68, 0.5],
  },
];

export const READER_PROFILES: ReaderProfile[] = [
  {
    icon: '🚀',
    title: 'ለ6 ወር ተሰውረው ሕይወታቸውን መቀየር ለሚፈልጉ',
    description: 'ከማኅበራዊ ሚዲያ ጫጫታ ወጥተው በ180 ቀን ውስጥ አዲስ የገቢ ሞተርና ዲሲፕሊን ለመገንባት ዝግጁ ለሆኑ።',
    gradient: 'var(--gB)',
    shadow: '#6b7cff',
    delay: '0s',
  },
  {
    icon: '🧠',
    title: 'የአስተሳሰብና የፓራዳይም ለውጥ ለሚፈልጉ',
    description: 'ንቁ አዕምሮ (5%) እና ድብቁ አዕምሮ (95%) እንዴት እንደሚሠሩ ተረድተው የድህነት ፕሮግራምን መስበር ለሚፈልጉ።',
    gradient: 'var(--gC)',
    shadow: '#c04bd8',
    delay: '-0.9s',
  },
  {
    icon: '💼',
    title: 'ተጨማሪ የገቢ ምንጭ ወይም ንግድ ለሚገነቡ',
    description: 'ከ50ዎቹ የሀብት መንገዶች (W1–W50) ከተፈጥሮ ዝንባሌያቸው ጋር የሚስማማውን መርጠው ለመጀመር ለሚፈልጉ።',
    gradient: 'var(--gD)',
    shadow: '#22d3a8',
    delay: '-1.8s',
  },
  {
    icon: '📈',
    title: 'ትርፋቸውንና ሀብታቸውን ወደ ቅርስ ማሳደግ ለሚፈልጉ',
    description: '50/30/20 የሀብት ሒሳብን፣ Use Value > Cash Value እና ከንቁ ገቢ ወደ ፓሲቭ ገቢ መሸጋገር ለሚሹ።',
    gradient: 'var(--gA)',
    shadow: '#ff9d0a',
    delay: '-2.7s',
  },
];

export const COMPARISON_PAIRS: ComparisonPair[] = [
  {
    id: 'path',
    toggleLabel: 'የድሮው መንገድ vs. የሀብታምነት ሳይንስ',
    headingLeft: '😟 ተራው የልፋት መንገድ (Old Limiting Paradigm)',
    headingRight: '🚀 የሀብታምነት ሳይንስ (Scientific Wealth Path)',
    leftItems: [
      '«ገንዘብ ለማግኘት ቀን ከሌሊት በጉልበት መልፋት አለብኝ» ብሎ ማመን',
      'ካፒታልና ዘመድ እስኪገኝ ድረስ ዓመታትን በ«ነገ እጀምራለሁ» ማሳለፍ',
      'የተበታተነ ትኩረትና በቀን 4+ ሰዓት በማኅበራዊ ሚዲያ ብክነት ማጥፋት',
      'በስሜት ወጪ ማብዛትና የገንዘብ መዝገብ አለመያዝ (Financial Blindness)',
    ],
    rightItems: [
      'ድብቁን አዕምሮ (95%) በ5ቱ የመደጋገም እርምጃዎች በብልጽግና መቅረጽ',
      'አሁን ባለህ ቦታና ዕውቀት ዛሬውኑ በውጤታማ ተግባር (Efficient Action) መጀመር',
      'ለ180 ቀናት (6 ወር) ተሰውሮ በ1 ዋና የሀብት መንገድ ላይ በጥልቀት ማተኮር',
      '50/30/20 የሀብት ሒሳብ፣ Use Value > Cash Value እና 6 Printable ቅጾችን መጠቀም',
    ],
    leftOutcome: 'ድካም፣ መዘግየት እና በ15ቱ የድህነት ወጥመዶች ውስጥ መዞር',
    rightOutcome: 'ሳይንሳዊ ዲሲፕሊን፣ የማያቋርጥ እሴት ፈጠራ እና ዘላቂ የሀብት ዕድገት',
  },
  {
    id: 'mind',
    toggleLabel: 'የውድድር አእምሮ vs. የፈጠራ አእምሮ',
    headingLeft: '⚔️ የውድድር አእምሮ (Competitive Mind)',
    headingRight: '🎨 የፈጠራ አእምሮ (Creative Mind)',
    leftItems: [
      '«ገንዘብ ውስን ነው፤ ሌላው ሲበለጽግ ለእኔ የሚተርፍ የለም» ብሎ ማሰብ',
      'በሌሎች ስኬት መቅናት፣ ማማት እና ገበያን በዋጋ መቀነስ ብቻ መሻማት',
      'ሌሎች ሰዎች ላይ የአእምሮ ጫና መፍጠር ወይም በጥድፊያ መሥራት',
      'ከደንበኛ የሚገኘውን ጥቅም ብቻ እያሰቡ ተጨባጭ እሴት አለመጨመር',
    ],
    rightItems: [
      'ሀብት ማለቂያ እንደሌለው አምኖ አዲስ እሴትና አዲስ ገበያ መፍጠር',
      'ሌሎች ሲበለጽጉ በደስታ ማክበርና ከስኬታቸው መማር',
      'በራስ ፈቃድ ላይ ብቻ በመሥራት በጽኑ ዓላማና በምስጋና መራመድ',
      'Use Value > Cash Value — ከሚከፈለው ገንዘብ በላይ እሴት መስጠት',
    ],
    leftOutcome: 'ፍርሃት፣ የውስጥ ጭንቀት እና የተገደበ ውጤት',
    rightOutcome: 'Impression of Increase፣ ታማኝ ደንበኞች እና የተባዛ ሀብት',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    num: '01',
    question: 'ይህ መጽሐፍ በየትኛው ቋንቋ ነው የተዘጋጀው?',
    answer:
      'መጽሐፉ በቀላል አማርኛ እና እንግሊዝኛ (Bilingual Amharic-English) ተዘጋጅቷል። የዋላስ ዲ. ዋትልስ «The Science of Getting Rich» ዋና ጽንሰ-ሀሳቦችን እና ዘመናዊ ተግባራዊ መመሪያዎችን በሁለቱም ቋንቋዎች በግልጽ ያቀርባል።',
  },
  {
    num: '02',
    question: 'በውስጡ ስንት ገጽ እና ምን ምን ክፍሎችን ይዟል?',
    answer:
      'ይህ Official Complete Master Edition ከ50+ ገጾች ጋር 18 ምዕራፎችን (ከመግቢያ እና ምዕራፍ 0 ፓራዳይም ሺፍት እስከ ምዕራፍ 18 የትውልድ ቅርስ)፣ 15 የድህነት ወጥመዶችን ከመዳኛዎቻቸው ጋር፣ 50 የሀብት መንገዶችን፣ የ180 ቀን (6 ወር) ካርታ፣ 6 Printable መከታተያ ቅጾችን፣ 8-Point Readiness Checklist፣ Glossary እና የብቃት ምስክር ወረቀት ያካትታል።',
  },
  {
    num: '03',
    question: '«ለ6 ወር ተሰወር» (6-Month Monk Mode) ማለት ምን ማለት ነው?',
    answer:
      'ለ180 ቀናት ያህል ከአላስፈላጊ የማኅበራዊ ሚዲያ ብክነት፣ ከአፍራሽ ወሬዎችና ከተበታተነ ትኩረት ራስን በማግለል፤ 5ቱን የመሰወር ህጎች በመከተል ከ50ዎቹ የሀብት መንገዶች በአንዱ ላይ በጥልቀት መሥራትና ዕለታዊ ውጤታማ ተግባር መፈጸም ማለት ነው።',
  },
  {
    num: '04',
    question: 'መጽሐፉ በአንድ ሌሊት ሀብታም የመሆን ዋስትና ይሰጣል?',
    answer:
      'በፍጹም አይሰጥም። መጽሐፉ የቁማር ወይም የአቋራጭ ሀብት ተስፋ አይሰጥም፤ ይልቁንም የንቁና ድብቅ አዕምሮ ፓራዳይም ሺፍት፣ የሀብት ሒሳብ (50/30/20 እና Rule of 72)፣ ውጤታማ ተግባር እና የ180 ቀን ዲሲፕሊን ይሰጥዎታል። ውጤቱ በእርስዎ ትኩረትና የዕለት ተዕለት ተግባር ላይ ይወሰናል።',
  },
  {
    num: '05',
    question: '6ቱ Printable ቅጾች እንዴት ጥቅም ላይ ይውላሉ?',
    answer:
      'በምዕራፍ 13 ውስጥ የሚገኙት ቅጾች (ከ6 ወር ቃልኪዳን ውል እስከ 30 ቀን ልማድ መከታተያ፣ 50/30/20 ሒሳብ፣ ዕለታዊ ተግባር መመዝገቢያ፣ የሀብት መንገድ መምረጫ ሚዛን እና የ180 ቀን መለኪያ) አትመው (Print) ወይም በደብተር ገልብጠው በየቀኑ እንዲሞሏቸው ተዘጋጅተዋል።',
  },
  {
    num: '06',
    question: 'መጽሐፉን እንዴት መግዛትና ማግኘት እችላለሁ?',
    answer:
      'በገጹ ላይ ያለውን «አሁን ይግዙ» ቁልፍ በመጫን ወደ የመጽሐፉ የመግዣ ገጽ በቀጥታ ይሄዳሉ (ዋጋው 999 ብር ነው)። ክፍያው እንደተጠናቀቀ ዲጂታል መጽሐፉን (PDF Master Edition) ወዲያውኑ አውርደው መጠቀም ይጀምራሉ፤ ተጨማሪ እገዛ ካስፈለገ በ0915508167 ወይም በkmulatu21@gmail.com ያግኙን።',
  },
];
