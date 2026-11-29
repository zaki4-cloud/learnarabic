import React, { useState } from 'react';
import { Volume2, Check, X, RotateCcw, Trophy, Award } from 'lucide-react';
import { LearningUnit, LetterItem } from '../types/curriculum';
import { playArabicAudio } from '../utils/audio';

interface PracticeDrillProps {
  unit: LearningUnit;
  onSaveScore?: (score: number) => void;
}

interface Question {
  id: string;
  prompt: string;
  audioPrompt?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const PracticeDrill: React.FC<PracticeDrillProps> = ({ unit, onSaveScore }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Generate dynamic questions based on unit's letters
  const generateQuestions = (): Question[] => {
    const letters = unit.letters;
    if (letters.length === 0) return [];

    const qs: Question[] = [];

    // Question 1: Audio sound recognition
    const l1 = letters[0];
    const otherChars1 = letters
      .filter((l) => l.id !== l1.id)
      .map((l) => l.char)
      .slice(0, 3);
    const options1 = [l1.char, ...otherChars1].sort(() => Math.random() - 0.5);
    qs.push({
      id: 'q1',
      prompt: 'האזינו לצליל ובחרו את האות המתאימה:',
      audioPrompt: l1.char,
      options: options1,
      correctIndex: options1.indexOf(l1.char),
      explanation: `הצליל שייך לאות ${l1.name} (${l1.char}).`,
    });

    // Question 2: Letter rule or Hebrew equivalent
    if (letters.length > 1) {
      const l2 = letters[1];
      const otherNames = letters
        .filter((l) => l.id !== l2.id)
        .map((l) => l.name)
        .slice(0, 3);
      const options2 = [l2.name, ...otherNames].sort(() => Math.random() - 0.5);
      qs.push({
        id: 'q2',
        prompt: `איזו אות מייצג התו הערבי "${l2.char}"?`,
        options: options2,
        correctIndex: options2.indexOf(l2.name),
        explanation: `האות "${l2.char}" נקראת ${l2.name} (${l2.hebrewSound}).`,
      });
    }

    // Question 3: Vocabulary word meaning (strictly exclude 'فَم')
    const lWithWord =
      letters
        .filter((l) => l.exampleWord && l.exampleWord !== 'فَم' && !l.exampleWord.includes('فَم'))
        .find((l) => l.exampleWord && l.exampleTranslation);
    if (lWithWord && lWithWord.exampleWord && lWithWord.exampleWord !== 'فَم' && !lWithWord.exampleWord.includes('فَم')) {
      const distractors = ['שלום', 'ספר', 'דלת', 'מים', 'בית'].filter(
        (w) => w !== lWithWord.exampleTranslation
      );
      const options3 = [lWithWord.exampleTranslation, ...distractors.slice(0, 3)].sort(
        () => Math.random() - 0.5
      );
      qs.push({
        id: 'q3',
        prompt: `מהו פירוש המילה לדוגמה "${lWithWord.exampleWord}"?`,
        audioPrompt: lWithWord.exampleWord,
        options: options3,
        correctIndex: options3.indexOf(lWithWord.exampleTranslation),
        explanation: `המילה "${lWithWord.exampleWord}" פירושה "${lWithWord.exampleTranslation}".`,
      });
    }

    // Question 4: Connection rule / number of forms
    if (unit.category === 'letters') {
      const nonConn = letters.find((l) => l.nonConnecting);
      if (nonConn) {
        qs.push({
          id: 'q4',
          prompt: `האם האות "${nonConn.char}" (${nonConn.name}) מתחברת לאות שבאה אחריה משמאל?`,
          options: ['לא מתחברת לעולם משמאל', 'כן, מתחברת תמיד', 'רק כשהיא בתחילת מילה'],
          correctIndex: 0,
          explanation: `נכון! האות ${nonConn.name} היא מאותיות "דוד ארז" שאינן מתחברות משמאל לעולם.`,
        });
      } else {
        const targetLetter = letters[0];
        const isSinOrShin =
          unit.id.includes('sin-shin') ||
          letters.some((l) => l.id === 'sin' || l.id === 'shin' || l.char === 'س' || l.char === 'ش');

        if (isSinOrShin) {
          const sinLetter = letters.find((l) => l.id === 'sin' || l.char === 'س') || targetLetter;
          qs.push({
            id: 'q4',
            prompt: `כמה צורות כתיבה יש לאות "${sinLetter.char}" (${sinLetter.name})?`,
            options: [
              '2 צורות (על הקו בתחילה/אמצע, ועם קערה בסוף/בודדת)',
              '4 צורות',
              'צורה אחת בלבד',
            ],
            correctIndex: 0,
            explanation: `נכון! לאות ${sinLetter.name} יש 2 צורות כתיבה בלבד (ולא 4): צורה על הקו (תחילה ואמצע) וצורה עם קערה (סוף ובודדת).`,
          });
        } else {
          qs.push({
            id: 'q4',
            prompt: `כמה צורות כתיבה יש לאות "${targetLetter.char}" (${targetLetter.name})?`,
            options: ['4 צורות מלאות (בודדת, תחילה, אמצע, סוף)', 'רק 2 צורות', 'צורה אחת בלבד'],
            correctIndex: 0,
            explanation: `נכון! האות ${targetLetter.name} מתחברת משני צדדיה ולכן יש לה 4 צורות.`,
          });
        }
      }
    }

    return qs;
  };

  const [questions, setQuestions] = useState<Question[]>(generateQuestions);

  const resetDrill = () => {
    setQuestions(generateQuestions());
    setCurrentIdx(0);
    setSelectedAnswer(null);
    setScore(0);
    setIsFinished(false);
  };

  if (questions.length === 0) {
    return null;
  }

  const currentQ = questions[currentIdx];

  const handleSelectOption = (index: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);

    const isCorrect = index === currentQ.correctIndex;
    const newScore = isCorrect ? score + 1 : score;
    if (isCorrect) {
      setScore(newScore);
    }

    setTimeout(() => {
      if (currentIdx + 1 < questions.length) {
        setCurrentIdx(currentIdx + 1);
        setSelectedAnswer(null);
      } else {
        setIsFinished(true);
        if (onSaveScore) {
          onSaveScore(newScore);
        }
      }
    }, 1400);
  };

  const handlePlayAudio = (text: string) => {
    setIsPlayingAudio(true);
    playArabicAudio(
      text,
      undefined,
      () => setIsPlayingAudio(true),
      () => setIsPlayingAudio(false)
    );
  };

  if (isFinished) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center space-y-4 shadow-xs">
        <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
          <Trophy className="w-8 h-8" />
        </div>
        <div>
          <h4 className="text-xl font-bold text-slate-900">כל הכבוד על סיום התרגול!</h4>
          <p className="text-sm text-slate-600 mt-1">
            ענית נכון על {score} מתוך {questions.length} שאלות ({percentage}%)
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={resetDrill}
            className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl text-sm transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>תרגול חוזר</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-5">
      {/* Header and counter */}
      <div className="flex items-center justify-between text-xs text-slate-500 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-1.5 font-medium text-slate-700">
          <Award className="w-4 h-4 text-indigo-600" />
          <span>מבדק ידע קצר ביחידה</span>
        </div>
        <span>
          שאלה {currentIdx + 1} מתוך {questions.length}
        </span>
      </div>

      {/* Question prompt */}
      <div className="space-y-3">
        <h4 className="text-base font-semibold text-slate-900">{currentQ.prompt}</h4>

        {currentQ.audioPrompt && (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handlePlayAudio(currentQ.audioPrompt!)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-medium rounded-lg text-xs transition-colors"
            >
              <Volume2 className={`w-4 h-4 ${isPlayingAudio ? 'animate-bounce' : ''}`} />
              <span>השמעת צליל</span>
            </button>
          </div>
        )}
      </div>

      {/* Answer options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {currentQ.options.map((opt, i) => {
          let btnStyle = 'border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40 text-slate-800';

          if (selectedAnswer !== null) {
            if (i === currentQ.correctIndex) {
              btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
            } else if (i === selectedAnswer) {
              btnStyle = 'border-rose-400 bg-rose-50 text-rose-800';
            } else {
              btnStyle = 'border-slate-200 opacity-50';
            }
          }

          return (
            <button
              key={i}
              type="button"
              disabled={selectedAnswer !== null}
              onClick={() => handleSelectOption(i)}
              className={`flex items-center justify-between p-3.5 rounded-xl border text-sm font-medium transition-all text-right ${btnStyle}`}
            >
              <span className="font-naskh text-base">{opt}</span>
              {selectedAnswer !== null && i === currentQ.correctIndex && (
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              )}
              {selectedAnswer === i && i !== currentQ.correctIndex && (
                <X className="w-4 h-4 text-rose-600 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* Feedback banner if answered */}
      {selectedAnswer !== null && (
        <div
          className={`p-3 rounded-xl text-xs leading-relaxed ${
            selectedAnswer === currentQ.correctIndex
              ? 'bg-emerald-50 text-emerald-800'
              : 'bg-rose-50 text-rose-800'
          }`}
        >
          {currentQ.explanation}
        </div>
      )}
    </div>
  );
};
