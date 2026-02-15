
import React, { useState } from 'react';
import { Experience, Language } from '../types';

interface CommunityWallProps {
  lang: Language;
  onBack: () => void;
  currentUser: string;
}

const CommunityWall: React.FC<CommunityWallProps> = ({ lang, onBack, currentUser }) => {
  const [experiences, setExperiences] = useState<Experience[]>([
    {
      id: '1',
      username: 'Amine',
      story: lang === 'fr' 
        ? 'Quelqu\'un m\'a envoyé un lien disant que j\'ai gagné un prix. J\'ai mis mon numéro, reçu un code et je l\'ai envoyé. Plus tard, j\'ai trouvé mes diamants Free Fire volés.' 
        : (lang === 'ar' ? 'أرسل لي شخص رابطاً يدعي فوزي بجائزة. أدخلت رقمي وأرسلت الكود الذي وصلني، ثم تم اختراق حسابي في فري فاير.' : 'فمة شكون بعثلي رابط قالي ربحت جائزة من عزيزة، دخلت حطيت نيمرو تلفوني جاني كود وبعثتهولو، مبعد نلقى روحي مشري بيهم جوهر في فري فاير.'),
      timestamp: new Date(),
      tag: lang === 'fr' ? 'SMS Phishing' : (lang === 'ar' ? 'تصيد عبر الرسائل' : 'تحيّل SMS')
    }
  ]);

  const [newStory, setNewStory] = useState('');
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStory.trim()) return;

    const experience: Experience = {
      id: Math.random().toString(36).substr(2, 9),
      username: currentUser,
      story: newStory,
      timestamp: new Date(),
      tag: lang === 'fr' ? 'Nouvelle expérience' : (lang === 'ar' ? 'تجربة جديدة' : 'تجربة جديدة')
    };

    setExperiences([experience, ...experiences]);
    setNewStory('');
    setShowForm(false);
  };

  const t = {
    ar: {
      voice: "🤝 صوت المجتمع العربي",
      title: "قصص واقعية للتعلم منها",
      desc: "تجارب حقيقية يشاركها الأفراد لتعزيز الوعي ضد الاحتيال الرقمي.",
      latest: "أحدث الشهادات",
      cancel: "إلغاء",
      share: "شارك قصتك +",
      placeholder: "اكتب تجربتك هنا ليتعلم الآخرون...",
      publish: "انشر الآن 🚀",
      tipTitle: "💡 نصيحة للمجتمع",
      tip1: "🛡️ قصتك قد تحمي عائلة بأكملها من التعرض للاحتيال.",
      tip2: "🚨 المحتالون يطورون أساليبهم باستمرار، والوعي هو سلاحنا الأول.",
      back: "رجوع للوحة التحكم"
    },
    tn: {
      voice: "🤝 صوت المجتمع التونسي",
      title: "قصص واقعية باش تتعلم منها",
      desc: "تجارب حقيقية من التوانسة لبعضهم باش نكونو أقوى ضد التحيّل",
      latest: "أحدث الشهادات",
      cancel: "إلغاء",
      share: "شارك قصتك +",
      placeholder: "أكتب قصتك بالتونسي لهنا...",
      publish: "انشر الآن 🚀",
      tipTitle: "💡 نصيحة للمجتمع",
      tip1: "🛡️ قصتك تنجم تحمي عائلة تونسية كاملة من خسارة فلوسها.",
      tip2: "🚨 الهاكرز ديما يطوروا في أساليبهم، الفضح هو السلاح متاعنا.",
      back: "رجوع للوحة التحكم"
    },
    fr: {
      voice: "🤝 Voix de la communauté",
      title: "Histoires réelles pour apprendre",
      desc: "Vraies expériences partagées pour être plus forts contre l'arnaque.",
      latest: "Derniers témoignages",
      cancel: "Annuler",
      share: "Partager +",
      placeholder: "Racontez votre histoire ici...",
      publish: "Publier maintenant 🚀",
      tipTitle: "💡 Conseil communautaire",
      tip1: "🛡️ Votre histoire peut protéger une famille entière contre la perte d'argent.",
      tip2: "🚨 Les hackers évoluent, dénoncer est notre meilleure arme.",
      back: "Retour au tableau de bord"
    }
  }[lang];

  return (
    <div className={`max-w-6xl mx-auto animate-fadeIn px-6 pb-24 ${(lang === 'ar' || lang === 'tn') ? 'text-right' : 'text-left'}`}>
      <div className="text-center mb-20 space-y-8">
        <div className="inline-flex items-center gap-3 px-8 py-3 bg-fuchsia-50 dark:bg-fuchsia-900/20 text-fuchsia-600 dark:text-fuchsia-400 rounded-3xl text-lg font-black shadow-inner">
          {t.voice}
        </div>
        <h2 className="text-6xl md:text-7xl font-black leading-tight">
          <span className="bg-clip-text text-transparent bg-gradient-to-l from-fuchsia-600 to-indigo-600">
            {t.title}
          </span>
        </h2>
        <p className="text-xl text-slate-500 dark:text-slate-400 font-bold max-w-2xl mx-auto">
          {t.desc}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-10">
          <div className={`flex flex-col sm:flex-row items-center justify-between gap-6 mb-4 ${(lang === 'ar' || lang === 'tn') ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}>
             <h3 className={`text-3xl font-black border-fuchsia-500 bg-clip-text text-transparent bg-gradient-to-l from-fuchsia-600 to-indigo-600 ${(lang === 'ar' || lang === 'tn') ? 'border-r-4 pr-4' : 'border-l-4 pl-4'}`}>
               {t.latest}
             </h3>
             <button 
               onClick={() => setShowForm(!showForm)}
               className="w-full sm:w-auto px-10 py-5 bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white font-black rounded-[2rem] hover:scale-105 transition-all shadow-xl shadow-fuchsia-200 dark:shadow-none"
             >
               {showForm ? t.cancel : t.share}
             </button>
          </div>

          {showForm && (
            <div className="bg-white dark:bg-slate-800 p-12 rounded-[3.5rem] shadow-2xl border-4 border-fuchsia-100 dark:border-slate-700 animate-slideUp">
               <textarea
                  rows={4}
                  placeholder={t.placeholder}
                  className={`w-full px-8 py-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 focus:border-fuchsia-500 outline-none text-2xl font-bold dark:text-white ${(lang === 'ar' || lang === 'tn') ? 'text-right' : 'text-left'}`}
                  value={newStory}
                  onChange={(e) => setNewStory(e.target.value)}
               />
               <button 
                onClick={handleSubmit} 
                className="w-full mt-6 py-5 bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white font-black rounded-2xl text-xl shadow-lg hover:opacity-90 transition-opacity"
               >
                 {t.publish}
               </button>
            </div>
          )}

          <div className="space-y-10">
            {experiences.map((exp) => (
              <div key={exp.id} className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-fuchsia-500 to-indigo-500 rounded-[3.5rem] blur opacity-10 group-hover:opacity-25 transition duration-500"></div>
                <div className="relative bg-white dark:bg-slate-800 p-12 rounded-[3.5rem] border border-slate-100 dark:border-slate-700 shadow-xl transition-all group-hover:translate-y-[-5px]">
                  <div className={`flex justify-between items-center mb-8 ${(lang === 'ar' || lang === 'tn') ? 'flex-row' : 'flex-row-reverse'}`}>
                    <div className={`flex items-center gap-5 ${(lang === 'ar' || lang === 'tn') ? 'flex-row' : 'flex-row-reverse'}`}>
                      <div className="w-16 h-16 bg-gradient-to-tr from-fuchsia-50 to-indigo-50 dark:from-slate-900 dark:to-slate-900 rounded-2xl flex items-center justify-center text-3xl shadow-inner border border-fuchsia-100/50 dark:border-slate-800">👤</div>
                      <div className={(lang === 'ar' || lang === 'tn') ? 'text-right' : 'text-left'}>
                        <h4 className="font-black text-2xl dark:text-white">{exp.username}</h4>
                        <p className="text-sm text-slate-400 font-bold uppercase tracking-widest">{exp.timestamp.toLocaleDateString()}</p>
                      </div>
                    </div>
                    <span className="px-6 py-2 bg-fuchsia-50 dark:bg-fuchsia-900/30 text-fuchsia-600 dark:text-fuchsia-400 rounded-full text-sm font-black border border-fuchsia-100/50 dark:border-fuchsia-900/50">
                      {exp.tag}
                    </span>
                  </div>
                  <p className="text-2xl leading-[1.8] text-slate-700 dark:text-slate-200 font-bold italic">
                    "{exp.story}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-10">
           <div className="bg-gradient-to-br from-indigo-800 to-indigo-950 p-12 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
              <h3 className="text-3xl font-black mb-8 border-b border-white/10 pb-6 flex items-center gap-3">
                <span className="text-4xl">💡</span> {t.tipTitle}
              </h3>
              <ul className="space-y-8 font-bold text-indigo-100 text-xl leading-relaxed">
                 <li className="flex items-start gap-4">
                    <span className="text-2xl text-fuchsia-400">🛡️</span> {t.tip1}
                 </li>
                 <li className="flex items-start gap-4">
                    <span className="text-2xl text-fuchsia-400">🚨</span> {t.tip2}
                 </li>
              </ul>
           </div>
           <button 
            onClick={onBack} 
            className="w-full py-6 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-black rounded-[2.5rem] shadow-xl border-4 border-slate-100 dark:border-slate-700 text-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-3"
           >
             <span>🔙</span> {t.back}
           </button>
        </div>
      </div>
    </div>
  );
};

export default CommunityWall;
