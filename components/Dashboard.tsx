
import React, { useState, useEffect } from 'react';
import { PLATFORMS } from '../constants';
import { Platform, HistoryItem, Language } from '../types';
import { getPlatformAdvice, askCyberExpert } from '../services/geminiService';

interface DashboardProps {
  lang: Language;
  selectedPlatformIds: string[];
  onAddPlatformRequest: (id: string) => void;
  onGoHome: () => void;
  onGoLegal: () => void;
  onGoCommunity: () => void;
  onAddHistory: (item: HistoryItem) => void;
  score: number;
  isCommunityUnlocked?: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ lang, selectedPlatformIds, onAddPlatformRequest, onGoHome, onGoLegal, onGoCommunity, onAddHistory, score, isCommunityUnlocked }) => {
  const [activePlatform, setActivePlatform] = useState<Platform | null>(null);
  const [advice, setAdvice] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [question, setQuestion] = useState('');
  const [expertReply, setExpertReply] = useState('');
  const [expertLoading, setExpertLoading] = useState(false);

  const selectedPlatforms: Platform[] = selectedPlatformIds.map(id => {
    const found = PLATFORMS.find(p => p.id === id);
    if (found) return found;
    return {
      id: id,
      name: id,
      description: 'Custom domain selected',
      icon: '🛡️',
      commonAttacks: ['Custom risks']
    };
  });

  useEffect(() => {
    if (activePlatform) {
      handlePlatformSelect(activePlatform);
    }
  }, [lang]);

  useEffect(() => {
    if (selectedPlatforms.length > 0 && !activePlatform) {
      const lastAdded = selectedPlatforms[selectedPlatforms.length - 1];
      handlePlatformSelect(lastAdded);
    }
  }, [selectedPlatformIds]);

  const handlePlatformSelect = async (platform: Platform) => {
    setActivePlatform(platform);
    setLoading(true);
    setExpertReply('');
    setQuestion('');
    const res = await getPlatformAdvice(platform.name, lang);
    setAdvice(res);
    setLoading(false);
  };

  const handleAskExpert = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    setExpertLoading(true);
    const reply = await askCyberExpert(question, activePlatform?.name || "Cybersecurity", lang);
    setExpertReply(reply);
    onAddHistory({
      id: Math.random().toString(36).substr(2, 9),
      platformName: activePlatform?.name || "General",
      question,
      answer: reply,
      timestamp: new Date()
    });
    setExpertLoading(false);
  };

  const t = {
    ar: {
      home: "🏠 الرئيسية",
      community: "🤝 المجتمع",
      communityLocked: "🔒 المجتمع (مغلق)",
      legal: "🆘 دليل الإنقاذ",
      guide: "دليلك الشخصي",
      ask: "اسأل الخبير",
      placeholder: "اكتب سؤالك هنا بوضوح...",
      send: "إرسال السؤال 🚀",
      sending: "جاري التحليل...",
      howProtect: "كيف تحمي ",
      adviceTitle: "نصائح ذهبية من خبير احميني",
      loadingAdvice: "جاري إعداد الحماية...",
      lockTooltip: "أكمل الاختبار الأول لفتح قسم المجتمع."
    },
    tn: {
      home: "🏠 الرئيسية",
      community: "🤝 المجتمع",
      communityLocked: "🔒 المجتمع (مسكر)",
      legal: "🆘 دليل الإنقاذ",
      guide: "دليلك الشخصي",
      ask: "اسأل الخبير",
      placeholder: "اسأل بالتونسي هنا...",
      send: "ارسل السؤال 🚀",
      sending: "جاري التحليل...",
      howProtect: "كيفاش تحمي ",
      adviceTitle: "نصائح ذهبية من خبير احميني",
      loadingAdvice: "قاعدين نجهزو في الحماية...",
      lockTooltip: "لازم تكمل أول اختبار باش تتحلك بلاصة المجتمع."
    },
    fr: {
      home: "🏠 Accueil",
      community: "🤝 Communauté",
      communityLocked: "🔒 Communauté (Bloquée)",
      legal: "🆘 Guide Secours",
      guide: "Votre Guide",
      ask: "Demander à l'expert",
      placeholder: "Votre question en français...",
      send: "Envoyer 🚀",
      sending: "Analyse...",
      howProtect: "Comment protéger ",
      adviceTitle: "Conseils d'expert Ahmini",
      loadingAdvice: "Préparation...",
      lockTooltip: "Terminez le quiz pour débloquer la communauté."
    }
  }[lang];

  const isRtl = lang === 'ar' || lang === 'tn';

  return (
    <div className={`max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 animate-fadeIn px-6 pb-24 ${isRtl ? 'text-right' : 'text-left'}`}>
      <aside className="lg:col-span-4 space-y-8">
        <div className="glass-panel p-8 rounded-[3rem]">
          <h3 className="text-xl font-black mb-6 text-white">{t.guide}</h3>
          <div className="space-y-4">
            {selectedPlatforms.map((p) => (
              <button
                key={p.id}
                onClick={() => handlePlatformSelect(p)}
                className={`w-full p-5 rounded-2xl flex items-center gap-4 transition-all border-2 ${
                  activePlatform?.id === p.id
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg'
                    : 'bg-slate-900/50 border-white/5 text-slate-400 hover:border-white/20'
                } ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <span className="text-2xl">{p.icon}</span>
                <span className="font-black text-sm flex-1">{p.name}</span>
              </button>
            ))}
          </div>
        </div>

        <nav className="flex flex-col gap-4">
          <button onClick={onGoHome} className="p-6 glass-panel rounded-3xl font-black flex items-center gap-4 hover:scale-105 transition-all text-white">
            {t.home}
          </button>
          <button onClick={onGoLegal} className="p-6 bg-red-600/90 text-white rounded-3xl shadow-lg font-black flex items-center gap-4 hover:bg-red-600 transition-all">
            {t.legal}
          </button>
          <button 
            onClick={onGoCommunity} 
            disabled={!isCommunityUnlocked}
            className={`p-6 rounded-3xl shadow-lg font-black flex items-center gap-4 transition-all ${
              isCommunityUnlocked 
                ? 'bg-indigo-600 text-white hover:bg-indigo-500' 
                : 'bg-slate-800 text-slate-500 cursor-not-allowed opacity-50'
            }`}
          >
            {isCommunityUnlocked ? t.community : t.communityLocked}
          </button>
        </nav>
      </aside>

      <main className="lg:col-span-8 space-y-12">
        {activePlatform && (
          <div className="glass-panel p-10 md:p-14 rounded-[4rem]">
            <div className={`flex items-center gap-6 mb-10 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
              <span className="text-6xl">{activePlatform.icon}</span>
              <h2 className="text-4xl font-black text-white">
                {t.howProtect} <span className="text-indigo-500">{activePlatform.name}</span>؟
              </h2>
            </div>

            <div className="space-y-8">
              <div className="p-8 bg-slate-950/80 rounded-[2.5rem] border border-white/5">
                <h3 className="text-indigo-400 font-black text-sm uppercase tracking-widest mb-4">{t.adviceTitle}</h3>
                {loading ? (
                  <div className="flex items-center gap-4 py-6">
                    <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="font-bold text-slate-400 italic">{t.loadingAdvice}</p>
                  </div>
                ) : (
                  <div className="text-xl font-bold leading-relaxed whitespace-pre-wrap text-slate-200">
                    {advice}
                  </div>
                )}
              </div>

              <div className="pt-8 border-t border-white/5">
                <h3 className="text-2xl font-black mb-6 text-white">{t.ask}</h3>
                <form onSubmit={handleAskExpert} className="space-y-4">
                  <div className="relative">
                    <textarea
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      placeholder={t.placeholder}
                      className="w-full"
                      rows={3}
                    />
                    <button
                      type="submit"
                      disabled={expertLoading || !question.trim()}
                      className="mt-4 w-full py-5 bg-indigo-600 text-white font-black rounded-2xl text-xl shadow-xl hover:bg-indigo-500 transition-all disabled:opacity-50"
                    >
                      {expertLoading ? t.sending : t.send}
                    </button>
                  </div>
                </form>

                {expertReply && (
                  <div className="mt-8 p-8 bg-indigo-900/20 rounded-[2.5rem] border border-indigo-500/30 animate-slideUp">
                    <div className={`flex items-start gap-4 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                      <span className="text-3xl">🛡️</span>
                      <div className="space-y-2">
                        <p className="font-black text-indigo-400 text-sm uppercase tracking-widest">خبير احميني</p>
                        <div className="text-lg font-bold leading-relaxed whitespace-pre-wrap text-slate-200">
                          {expertReply}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
