
import React, { useState } from 'react';
import { getLegalStepsTunisia } from '../services/geminiService';
import { Language } from '../types';

interface LegalHelpProps {
  lang: Language;
  onBack: () => void;
}

const LegalHelp: React.FC<LegalHelpProps> = ({ lang, onBack }) => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    const res = await getLegalStepsTunisia(query, lang);
    setResult(res);
    setLoading(false);
  };

  const t = {
    ar: {
      title: "دليل الإنقاذ القانوني",
      desc: "إذا تعرضت لهجوم أو سرقة بيانات، أخبرنا بما حدث وسنوجهك قانونياً في تونس.",
      placeholder: "مثلاً: شخص سرق صوري ويقوم بابتزازي... أو سرقة أموال من بطاقتي البنكية.",
      btn: "أخبرني ماذا أفعل الآن",
      loading: "جاري البحث في الإجراءات القانونية...",
      stepsTitle: "الخطوات القانونية في تونس",
      disclaimer: "تنبيه: هذا الدليل استشاري فقط. يرجى التوجه لأقرب مركز أمن أو محامٍ فوراً.",
      back: "العودة للوحة التحكم"
    },
    tn: {
      title: "دليل الإنقاذ القانوني",
      desc: "إذا تعرضت لهجوم أو سرقة معطيات أحكي لنا شنوة صار وباش نوجهوك قانونياً في تونس",
      placeholder: "مثلاً: فمة شكون سرقلي تصاوري وقاعد يبتز فيا بيهم... أو سرقولي فلوسي من كارت d17",
      btn: "أعطيني شنوة لازم نعمل توّة",
      loading: "قاعدين نثبتو في الإجراءات القانونية...",
      stepsTitle: "الخطوات القانونية في تونس",
      disclaimer: "تنبيه: هذا الدليل هو استشاري فقط. يرجى التوجه لأقرب مركز أمن أو محامٍ في أقرب وقت.",
      back: "رجوع للوحة التحكم"
    },
    fr: {
      title: "Guide de Secours Légal",
      desc: "Si vous avez été attaqué, racontez-nous et nous vous guiderons juridiquement en Tunisie.",
      placeholder: "Ex: Quelqu'un a volé mes photos et me fait chanter... ou volé de l'argent sur ma carte.",
      btn: "Dites-moi quoi faire maintenant",
      loading: "Vérification des procédures légales...",
      stepsTitle: "Procédures légales en Tunisie",
      disclaimer: "Attention : Ce guide est consultatif. Veuillez vous rendre au poste de police ou chez un avocat dès que possible.",
      back: "Retour au tableau de bord"
    }
  }[lang];

  return (
    <div className={`max-w-4xl mx-auto animate-fadeIn px-4 ${(lang === 'ar' || lang === 'tn') ? 'text-right' : 'text-left'}`}>
      <div className="bg-white dark:bg-slate-800 p-10 md:p-14 rounded-[3.5rem] shadow-2xl border border-red-100 dark:border-red-900/30 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-red-500/5 rounded-full -ml-32 -mt-32 blur-[100px]"></div>
        
        <div className={`flex flex-col md:flex-row items-center gap-8 mb-12 ${(lang === 'ar' || lang === 'tn') ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
          <div className="w-24 h-24 bg-red-100 dark:bg-red-900/40 rounded-3xl flex items-center justify-center text-5xl shadow-inner border border-red-200">
            🆘
          </div>
          <div>
            <h2 className="text-4xl font-extrabold dark:text-white mb-3">{t.title}</h2>
            <p className="text-xl text-slate-500 font-bold">{t.desc}</p>
          </div>
        </div>

        <form onSubmit={handleSearch} className="relative mb-12">
          <textarea
            rows={4}
            placeholder={t.placeholder}
            className={`w-full px-8 py-6 rounded-3xl bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 focus:border-red-500 outline-none transition-all dark:text-white font-bold text-lg ${(lang === 'ar' || lang === 'tn') ? 'text-right' : 'text-left'}`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="mt-4 w-full bg-gradient-to-r from-red-600 to-fuchsia-600 text-white font-black py-5 rounded-2xl text-xl hover:scale-[1.02] active:scale-95 transition-all shadow-xl disabled:opacity-30"
          >
            {loading ? t.loading : t.btn}
          </button>
        </form>

        {result && (
          <div className="p-10 bg-slate-50 dark:bg-slate-900/80 rounded-[2.5rem] border-2 border-fuchsia-100 dark:border-fuchsia-900/30 animate-slideUp">
             <div className={`flex items-center gap-3 mb-6 text-fuchsia-700 dark:text-fuchsia-400 font-black text-2xl ${(lang === 'ar' || lang === 'tn') ? 'flex-row' : 'flex-row-reverse'}`}>
                <span>⚖️</span> {t.stepsTitle}
             </div>
             <div className="text-slate-800 dark:text-slate-100 leading-loose whitespace-pre-wrap font-bold text-xl">
                {result}
             </div>
             <div className="mt-8 p-6 bg-red-50 dark:bg-red-900/20 rounded-2xl border border-red-100 text-red-700 dark:text-red-400 font-black text-center">
                {t.disclaimer}
             </div>
          </div>
        )}

        <div className="mt-12 flex justify-center">
          <button
            onClick={onBack}
            className="px-10 py-4 bg-slate-900 text-white font-black rounded-2xl hover:bg-slate-800 transition-all flex items-center gap-3"
          >
            <span>🔙</span> {t.back}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LegalHelp;
