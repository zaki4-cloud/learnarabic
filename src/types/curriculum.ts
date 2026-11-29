export type LetterFormType = 'isolated' | 'initial' | 'medial' | 'final';

export interface LetterFormsSvg {
  isolated: string;
  initial?: string;
  medial?: string;
  final?: string;
}

export interface LetterItem {
  id: string;
  char: string;
  name: string;
  nameArabic?: string;
  hebrewSound: string;
  svgForms: LetterFormsSvg;
  explanation: string;
  memoryTip?: string;
  soundDescription?: string;
  positionDescription?: string;
  exampleWord: string;
  exampleTranslation: string;
  audioUrl?: string;
  customAudioUrl?: string;
  nonConnecting?: boolean; // For letters that do not connect from the left
}

export interface GoogleFormItem {
  id: string;
  title: string;
  url: string;
}

export interface LearningUnit {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  description: string;
  category: 'letters' | 'vowels' | 'rules';
  badgeColor?: string;
  letters: LetterItem[];
  googleFormUrl?: string;
  googleFormTitle?: string;
  googleForms?: GoogleFormItem[];
}

export interface StudentProgress {
  completedLetters: string[]; // letter ids
  completedUnits: string[]; // unit ids
  practicedTraces: string[]; // letter ids
  drillScores: Record<string, number>; // unitId -> high score
}
