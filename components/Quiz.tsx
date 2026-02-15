
import React, { useState } from 'react';
import { QuizQuestion, Language } from '../types';
import { QUIZ_QUESTIONS as FALLBACK_QUESTIONS } from '../constants';

interface QuizProps {
  lang: Language;
  questions?: QuizQuestion[];
  onFinish: (score: number) => void;
  onBack: () => void;
  isNewPlatform?: boolean;
}

const Quiz: React.FC<QuizProps> = ({ lang, questions, onFinish, onBack, isNewPlatform }) => {
  const activeQuestions = questions && questions.length > 0 ? questions : FALLBACK_QUESTIONS;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentQuestion = activeQuestions[currentIndex];
  const totalQuestions = activeQuestions.length;

  const handleSelect = (idx: number) => {
    if (showExplanation) return;
    setSelectedOption(idx);
    setShowExplanation(true);
    if (idx === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowExplanation(false);
      setSelectedOption(null);
    } else {
      onFinish(score);
    }
  };

  const t = {
    ar: {
      level: "المستوى: ",
      expert: "تفسير الخبير",
      next: "السؤال التالي ✨",
      finish: "عرض النتيجة النهائية 🏆",
      stop: "كفى، أرني النتيجة"
    },
    tn: {
      level: "المستوى: ",
      expert: "تفسير الخبير",
      next: "السؤال الجاي ✨",
      finish: "شوف النتيجة النهائية 🏆",
      stop: "كافي، وريني النتيجة"
    },
    fr: {
      level: "Niveau : ",
      expert: "Explication de l'expert",
      next: "Question suivante ✨",
      finish: "Voir le score final 🏆",
      stop: "Assez, voir mon score"
    }
  }[lang];

  return (
    <div className={`max-w-3xl mx-auto animate-fadeIn ${(lang === 'ar' || lang === 'tn') ? 'text-right' : 'text-left'}`}>
      <div className="bg-white dark:bg-slate-800 p-12 md:p-16 rounded-[4rem] shadow-2xl border border-slate-100 dark:border-slate-700 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-fuchsia-500/5 rounded-full -mr-32 -mt-32 blur-[80px]"></div>

        <div className={`flex justify-between items-center mb-14 gap-8 ${(lang === 'ar' || lang === 'tn') ? 'flex-row' : 'flex-row-reverse'}`}>
          <button 
            onClick={onBack}
            className="w-14 h-14 bg-slate-50 dark:bg-slate-900 rounded-[1.5rem] flex items-center justify-center text-slate-400 hover:text-fuchsia-600 hover:bg-white dark:hover:bg-slate-800 transition-all border-2 border-slate-100 dark:border-slate-800 shadow-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-7 w-7 ${lang === 'fr' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <div className="flex-1 space-y-3 text-center">
             <div className="flex justify-between items-end mb-1 px-2">
                <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">{t.level} {currentIndex < 4 ? '1' : '2'}</span>
                <span className="text-xl font-black text-fuchsia-600 dark:text-fuchsia-400">{currentIndex + 1} <span className="text-sm text-slate-300">/ {totalQuestions}</span></span>
             </div>
             <div className="h-4 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden p-1 border border-slate-50 dark:border-slate-800 shadow-inner">
              <div 
                className="h-full bg-gradient-to-r from-fuchsia-500 to-indigo-600 rounded-full transition-all duration-1000 ease-out shadow-lg" 
                style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <h2 className="text-3xl md:text-4xl font-extrabold mb-12 dark:text-white leading-[1.3] tracking-tight">{currentQuestion.question}</h2>

        <div className="space-y-5">
          {currentQuestion.options.map((option, idx) => {
            let bgClass = "bg-slate-50 dark:bg-slate-900/60 hover:bg-white dark:hover:bg-slate-700 border-slate-100 dark:border-slate-800 hover:shadow-xl hover:border-fuchsia-300";
            let textClass = "text-slate-700 dark:text-slate-200";
            
            if (showExplanation) {
              if (idx === currentQuestion.correctAnswer) {
                bgClass = "bg-green-50 dark:bg-green-900/20 border-green-500 shadow-xl shadow-green-100 dark:shadow-none ring-2 ring-green-100 dark:ring-green-900/50";
                textClass = "text-green-700 dark:text-green-300";
              } else if (idx === selectedOption) {
                bgClass = "bg-red-50 dark:bg-red-900/20 border-red-500 ring-2 ring-red-100 dark:ring-red-900/50";
                textClass = "text-red-700 dark:text-red-300";
              }
            }

            return (
              <button
                key={idx}
                disabled={showExplanation}
                onClick={() => handleSelect(idx)}
                className={`w-full p-7 rounded-[2.5rem] border-4 transition-all font-black text-xl flex items-center gap-6 relative group ${(lang === 'ar' || lang === 'tn') ? 'text-right' : 'text-left'} ${bgClass} ${textClass}`}
              >
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center border-2 text-sm font-black transition-all ${showExplanation && idx === currentQuestion.correctAnswer ? 'bg-green-500 border-green-500 text-white scale-110 shadow-lg' : 'border-slate-200 dark:border-slate-700 text-slate-400 group-hover:border-fuchsia-400'}`}>
                  {String.fromCharCode(65 + idx)}
                </div>
                <span className="flex-1 leading-tight">{option}</span>
              </button>
            );
          })}
        </div>

        {showExplanation && (
          <div className="mt-12 p-10 bg-gradient-to-l from-fuchsia-50/50 to-white dark:from-slate-900 dark:to-slate-800/50 rounded-[3rem] border-4 border-fuchsia-100 dark:border-fuchsia-900/30 animate-slideUp shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-fuchsia-500/5 rounded-full blur-2xl"></div>
            <div className={`flex items-start gap-6 relative ${(lang === 'ar' || lang === 'tn') ? 'text-right' : 'text-left'}`}>
              <span className="text-4xl filter drop-shadow-md">💡</span>
              <div className="space-y-3">
                 <p className="text-fuchsia-600 dark:text-fuchsia-400 text-sm font-black uppercase tracking-widest">{t.expert}</p>
                 <p className="text-slate-700 dark:text-slate-100 text-xl leading-relaxed font-bold">
                   {currentQuestion.explanation}
                 </p>
              </div>
            </div>
            
            <div className="mt-10 flex flex-col md:flex-row gap-5">
              <button
                onClick={handleNext}
                className="flex-1 bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white font-black py-6 rounded-[2rem] text-xl hover:scale-[1.03] active:scale-95 transition-all shadow-2xl shadow-fuchsia-200 dark:shadow-none"
              >
                {currentIndex === totalQuestions - 1 ? t.finish : t.next}
              </button>

              {currentIndex >= 4 && currentIndex < totalQuestions - 1 && (
                <button
                  onClick={() => onFinish(score)}
                  className="px-10 py-6 border-2 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 font-black rounded-[2rem] hover:bg-slate-50 dark:hover:bg-slate-700 transition-all text-lg"
                >
                  {t.stop}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Quiz;
