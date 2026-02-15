
import React, { useState, useEffect } from 'react';
import { AppStep, User, QuizQuestion, HistoryItem, Language, DifficultyLevel } from './types';
import ThemeToggle from './components/ThemeToggle';
import Auth from './components/Auth';
import Onboarding from './components/Onboarding';
import Quiz from './components/Quiz';
import Dashboard from './components/Dashboard';
import LegalHelp from './components/LegalHelp';
import CommunityWall from './components/CommunityWall';
import { generateQuizQuestions } from './services/geminiService';
import { PLATFORMS } from './constants';
import './firebase'; 

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>('AUTH');
  const [user, setUser] = useState<User | null>(null);
  const [lang, setLang] = useState<Language>('tn');
  const [quizLevel, setQuizLevel] = useState<DifficultyLevel>('beginner');
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [hasCompletedActivity, setHasCompletedActivity] = useState(false);
  const [isDark, setIsDark] = useState(true); // Default to dark for better aesthetic
  const [dynamicQuestions, setDynamicQuestions] = useState<QuizQuestion[]>([]);
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState(false);
  const [chatHistory, setChatHistory] = useState<HistoryItem[]>([]);
  const [showProfileDrawer, setShowProfileDrawer] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    document.documentElement.dir = (lang === 'ar' || lang === 'tn') ? 'rtl' : 'ltr';
    document.documentElement.lang = lang === 'tn' ? 'ar' : lang;
  }, [lang]);

  const handleAuthSuccess = (userData: User) => {
    setUser(userData);
    setStep('ONBOARDING');
  };

  const togglePlatform = (id: string) => {
    setSelectedPlatforms(prev =>
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const startQuiz = async (platformIds: string[], level: DifficultyLevel) => {
    setQuizLevel(level);
    setIsGeneratingQuiz(true);
    const platformNames = platformIds.map(id => {
      const p = PLATFORMS.find(item => item.id === id);
      return p ? p.name : id;
    });
    
    const questions = await generateQuizQuestions(platformNames, lang, level);
    if (questions.length > 0) {
      setDynamicQuestions(questions);
    }
    setIsGeneratingQuiz(false);
    setStep('QUIZ');
  };

  const handleQuizFinish = (finalScore: number) => {
    setScore(finalScore);
    setHasCompletedActivity(true);
    setStep('DASHBOARD');
  };

  const resetAll = () => {
    setUser(null);
    setStep('AUTH');
    setSelectedPlatforms([]);
    setDynamicQuestions([]);
    setHasCompletedActivity(false);
    setScore(0);
    setChatHistory([]);
    setShowProfileDrawer(false);
  };

  const t = {
    ar: {
      title: "احميني 🇹🇳",
      subtitle: "درعكم الرقمي الموثوق",
      profile: "الملف الشخصي",
      history: "سجل الاستشارات",
      noHistory: "لا يوجد سجل استشارات حالياً.",
      logout: "تسجيل الخروج",
      loadingQuiz: "جاري إعداد الاختبار المخصص...",
    },
    tn: {
      title: "احميني 🇹🇳",
      subtitle: "درعك الرقمي التونسي",
      profile: "ملف الحماية",
      history: "تاريخ الاستشارات",
      noHistory: "ما عندكش استشارات سابقة حتى توة.",
      logout: "تسجيل الخروج",
      loadingQuiz: "قاعدين نحضرولك في تحدي حقيقي...",
    },
    fr: {
      title: "Ahmini 🇹🇳",
      subtitle: "Votre bouclier numérique",
      profile: "Profil de Protection",
      history: "Historique",
      noHistory: "Aucun historique pour le moment.",
      logout: "Déconnexion",
      loadingQuiz: "Préparation de votre quiz...",
    }
  }[lang];

  return (
    <div className={`min-h-screen flex flex-col transition-all duration-500 font-['Cairo']`}>
      {showProfileDrawer && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md transition-all" onClick={() => setShowProfileDrawer(false)}></div>
          <div className={`relative w-full max-w-md bg-slate-900 h-full shadow-2xl animate-slideLeft flex flex-col p-10 ${(lang === 'ar' || lang === 'tn') ? 'text-right' : 'text-left'} border-r border-slate-800`}>
             <button onClick={() => setShowProfileDrawer(false)} className="self-start p-3 hover:bg-slate-800 rounded-2xl transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
             </button>
             <h2 className="text-3xl font-black mb-8 text-white">{t.profile}</h2>
             <div className="bg-gradient-to-tr from-fuchsia-600 to-indigo-600 w-24 h-24 rounded-3xl flex items-center justify-center text-white text-4xl font-black mb-6 mx-auto shadow-2xl rotate-3">{user?.username[0].toUpperCase()}</div>
             <p className="text-center font-black text-2xl mb-2 text-white">{user?.username}</p>
             <p className="text-center font-bold text-sm text-slate-400 mb-8">{user?.email}</p>
             
             {user?.birthDate && user?.residence && (
               <div className="bg-slate-800 p-6 rounded-3xl mb-8 space-y-3 border border-slate-700">
                  <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Information</p>
                  <div className="flex items-center gap-3 font-bold text-slate-200">
                    <span className="text-xl">🎂</span> {user.birthDate}
                  </div>
                  <div className="flex items-center gap-3 font-bold text-slate-200">
                    <span className="text-xl">📍</span> {user.residence}
                  </div>
               </div>
             )}

             <div className="flex-1 overflow-y-auto custom-scrollbar">
               <h4 className="font-black text-xs text-slate-500 mb-6 border-b border-slate-800 pb-2 uppercase tracking-widest">{t.history}</h4>
               {chatHistory.length === 0 ? <p className="text-slate-500 italic text-center py-10">{t.noHistory}</p> : 
                chatHistory.map(item => (
                  <div key={item.id} className="p-5 bg-slate-800 rounded-2xl mb-4 border border-slate-700 hover:border-indigo-500 transition-all">
                    <p className="font-black text-sm mb-2 text-slate-200">{item.question}</p>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{item.answer}</p>
                  </div>
                ))
               }
             </div>
             <button onClick={resetAll} className="mt-6 w-full py-4 bg-red-900/10 text-red-400 font-black rounded-2xl border border-red-900/30 transition-all hover:bg-red-900/20">
               {t.logout}
             </button>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-50 backdrop-blur-2xl bg-slate-950/70 border-b border-white/5 px-6 py-4">
        <div className={`max-w-7xl mx-auto flex justify-between items-center ${(lang === 'ar' || lang === 'tn') ? 'flex-row-reverse' : 'flex-row'}`}>
          <div className={`flex items-center gap-4 group cursor-pointer ${(lang === 'ar' || lang === 'tn') ? 'flex-row-reverse' : 'flex-row'}`} onClick={() => user ? setStep('DASHBOARD') : setStep('AUTH')}>
            <div className="w-12 h-12 bg-gradient-to-tr from-indigo-600 to-slate-800 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-xl transition-transform group-hover:scale-110">🛡️</div>
            <div className={`flex flex-col ${(lang === 'ar' || lang === 'tn') ? 'items-end' : 'items-start'}`}>
              <h1 className="text-2xl font-black text-white title-glow tracking-tight leading-none mb-1">{t.title}</h1>
              <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em]">{t.subtitle}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-5">
            <div className="flex bg-white/5 p-1.5 rounded-2xl border border-white/10 shadow-inner">
              {(['ar', 'fr', 'tn'] as Language[]).map(l => (
                <button 
                  key={l}
                  onClick={() => setLang(l)} 
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-black transition-all ${lang === l ? 'bg-white text-slate-900 shadow-lg scale-105' : 'text-slate-400 hover:text-white'}`}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            {user && (
              <button 
                onClick={() => setShowProfileDrawer(true)} 
                className="w-11 h-11 bg-slate-800 rounded-2xl flex items-center justify-center font-black text-indigo-400 border border-white/10 shadow-lg hover:border-indigo-500 transition-all"
              >
                {user.username[0].toUpperCase()}
              </button>
            )}
            <ThemeToggle isDark={isDark} onToggle={() => setIsDark(!isDark)} />
          </div>
        </div>
      </header>

      <main className="flex-1 py-12 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          {isGeneratingQuiz ? (
            <div className="flex flex-col items-center justify-center py-32 text-center space-y-10 animate-fadeIn">
              <div className="relative">
                <div className="w-24 h-24 border-8 border-white/5 border-t-indigo-600 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center text-3xl">🛡️</div>
              </div>
              <h2 className="text-3xl font-black text-white leading-tight">{t.loadingQuiz}</h2>
            </div>
          ) : (
            <div className="animate-up">
              {step === 'AUTH' && <Auth onAuthSuccess={handleAuthSuccess} lang={lang} />}
              {step === 'ONBOARDING' && <Onboarding lang={lang} selectedPlatforms={selectedPlatforms} onTogglePlatform={togglePlatform} onNext={(level) => startQuiz(selectedPlatforms, level)} onBack={() => setStep('AUTH')} />}
              {step === 'QUIZ' && <Quiz lang={lang} questions={dynamicQuestions} onFinish={handleQuizFinish} onBack={() => setStep('ONBOARDING')} />}
              {step === 'DASHBOARD' && <Dashboard lang={lang} selectedPlatformIds={selectedPlatforms} onAddPlatformRequest={(id) => startQuiz([id], quizLevel)} onGoHome={() => setStep('ONBOARDING')} onGoLegal={() => setStep('LEGAL_HELP')} onGoCommunity={() => setStep('COMMUNITY')} onAddHistory={(item) => setChatHistory([item, ...chatHistory])} score={score} isCommunityUnlocked={hasCompletedActivity} />}
              {step === 'LEGAL_HELP' && <LegalHelp lang={lang} onBack={() => setStep('DASHBOARD')} />}
              {step === 'COMMUNITY' && <CommunityWall lang={lang} onBack={() => setStep('DASHBOARD')} currentUser={user?.username || ''} />}
            </div>
          )}
        </div>
      </main>
      
      <footer className="py-12 px-6 border-t border-white/5 mt-20 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
           <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center font-bold text-white">🇹🇳</div>
              <p className="font-black text-sm tracking-widest text-white uppercase">{t.title}</p>
           </div>
           <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em]">© 2024 - Unified Digital Defense</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
