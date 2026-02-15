
import React, { useState } from 'react';
import { PLATFORMS } from '../constants';
import { Language, DifficultyLevel } from '../types';

interface OnboardingProps {
  lang: Language;
  selectedPlatforms: string[];
  onTogglePlatform: (id: string) => void;
  onNext: (level: DifficultyLevel) => void;
  onBack: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ lang, selectedPlatforms, onTogglePlatform, onNext, onBack }) => {
  const [customInput, setCustomInput] = useState('');
  const [level, setLevel] = useState<DifficultyLevel>('beginner');

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (customInput.trim() && !selectedPlatforms.includes(customInput.trim())) {
      onTogglePlatform(customInput.trim());
      setCustomInput('');
    }
  };

  const t = {
    ar: {
      step: "📍 الخطوة الأولى: التشخيص",
      titleStart: "ماذا تريد أن تحمي ",
      titleEnd: "اليوم؟",
      desc: "اختر المجالات التي تهمك لنركز معك على الحماية والتدريب المتخصص.",
      custom: "🚀 مجال مخصص؟",
      customDesc: "أدخل أي مجال يهمك وسنجهز لك حماية خاصة.",
      customPlaceholder: "مثلاً: التداول الرقمي",
      customAdd: "إضافة +",
      list: "قائمة اهتماماتك",
      noList: "لم تختر أي مجال بعد",
      back: "رجوع",
      start: "ابدأ التشخيص الذكي",
      beginner: "مبتدئ",
      intermediate: "متوسط",
      advanced: "متقدم"
    },
    tn: {
      step: "📍 الخطوة الأولى: التشخيص",
      titleStart: "شنوة تحب ",
      titleEnd: "تحمي اليوم؟",
      desc: "اختار المجالات اللي تهمك باش نركزوا معاك في الحماية والتدريب.",
      custom: "🚀 مجال مخصص؟",
      customDesc: "أكتب أي دومين يهمك وباش نحضرولك حماية خاصة ليك.",
      customPlaceholder: "مثلاً: التداول الرقمي",
      customAdd: "زيدو +",
      list: "قائمة اهتماماتك",
      noList: "لم تختر أي مجال بعد",
      back: "رجوع",
      start: "ابدأ التشخيص الذكي",
      beginner: "مبتدئ",
      intermediate: "متوسط",
      advanced: "متقدم"
    },
    fr: {
      step: "📍 Étape 1 : Diagnostic",
      titleStart: "Que souhaitez-vous ",
      titleEnd: "protéger aujourd'hui ?",
      desc: "Choisissez les domaines qui vous intéressent pour un entraînement personnalisé.",
      custom: "🚀 Domaine personnalisé ?",
      customDesc: "Saisissez n'importe quel domaine et nous préparerons une protection spécifique.",
      customPlaceholder: "Ex: Trading digital",
      customAdd: "Ajouter +",
      list: "Vos intérêts",
      noList: "Aucun domaine sélectionné",
      back: "Retour",
      start: "Démarrer le Diagnostic",
      beginner: "Débutant",
      intermediate: "Intermédiaire",
      advanced: "Avancé"
    }
  }[lang];

  return (
    <div className={`max-w-7xl mx-auto animate-up px-6 pb-24 ${(lang === 'ar' || lang === 'tn') ? 'text-right' : 'text-left'}`}>
      <div className="text-center mb-16 space-y-6">
        <div className="inline-block px-4 py-1 bg-white/5 border border-white/10 text-indigo-400 rounded-lg text-xs font-black uppercase tracking-widest">
          {t.step}
        </div>
        <h2 className="text-4xl md:text-7xl font-black leading-tight text-white title-glow">
          {t.titleStart}
          <span className="text-indigo-500">
            {t.titleEnd}
          </span>
        </h2>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto font-bold leading-relaxed">
          {t.desc}
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {PLATFORMS.map((platform) => {
            const isSelected = selectedPlatforms.includes(platform.id);
            return (
              <button
                key={platform.id}
                onClick={() => onTogglePlatform(platform.id)}
                className={`p-8 rounded-[3rem] transition-all duration-300 border-2 ${
                  isSelected
                    ? 'border-indigo-500 bg-slate-900 shadow-2xl scale-[1.02]'
                    : 'border-white/5 bg-slate-950/40 opacity-80 hover:opacity-100 hover:border-white/20'
                }`}
              >
                <div className="flex justify-between items-center mb-6">
                  <span className="text-6xl">{platform.icon}</span>
                  {isSelected && <span className="text-indigo-400 text-2xl">🛡️</span>}
                </div>
                <h3 className="text-2xl font-black text-white mb-2">{platform.name}</h3>
                <p className="text-sm text-slate-400 font-bold leading-relaxed">{platform.description}</p>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-4 space-y-8">
          <div className="bg-indigo-600 p-10 rounded-[3rem] text-white shadow-2xl border border-white/10">
             <h3 className="text-xl font-black mb-4 flex items-center gap-3">🚀 {t.custom}</h3>
             <p className="text-indigo-100 font-bold mb-8 text-sm opacity-90">{t.customDesc}</p>
             <form onSubmit={handleAddCustom} className="space-y-4">
               <input
                 type="text"
                 placeholder={t.customPlaceholder}
                 className="w-full !bg-slate-950 !border-white/10 !text-white"
                 value={customInput}
                 onChange={(e) => setCustomInput(e.target.value)}
               />
               <button
                 type="submit"
                 disabled={!customInput.trim()}
                 className="w-full bg-white text-indigo-600 font-black py-4 rounded-xl hover:bg-slate-50 transition-all disabled:opacity-30"
               >
                 {t.customAdd}
               </button>
             </form>
          </div>

          <div className="glass-panel p-8 rounded-[2.5rem]">
            <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">{t.list}</h4>
            {selectedPlatforms.length === 0 ? (
              <p className="text-slate-500 italic text-sm">{t.noList}</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {selectedPlatforms.map(id => (
                  <span key={id} className="px-3 py-1 bg-white/10 border border-white/10 rounded-lg text-xs font-black text-indigo-300">
                    {PLATFORMS.find(p => p.id === id)?.name || id}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-16 flex flex-col md:flex-row justify-center items-center gap-8">
        <button
          onClick={onBack}
          className="px-10 py-5 bg-white/5 border border-white/10 text-slate-400 font-black rounded-2xl hover:text-white transition-all"
        >
          {t.back}
        </button>
        <button
          disabled={selectedPlatforms.length === 0}
          onClick={() => onNext(level)}
          className={`px-20 py-6 rounded-[2.5rem] font-black text-2xl transition-all shadow-2xl ${
            selectedPlatforms.length > 0
              ? 'bg-indigo-600 text-white hover:scale-105 hover:bg-indigo-500'
              : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-white/5'
          }`}
        >
          {t.start}
        </button>
      </div>
    </div>
  );
};

export default Onboarding;
