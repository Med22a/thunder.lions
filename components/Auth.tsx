
import React, { useState } from 'react';
import { User, Language } from '../types';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup } from 'firebase/auth';

interface AuthProps {
  onAuthSuccess: (user: User) => void;
  lang: Language;
}

const Auth: React.FC<AuthProps> = ({ onAuthSuccess, lang }) => {
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const t = {
    ar: {
      welcome: "مرحباً بكم في احميني 🇹🇳",
      desc: "درعكم الرقمي التونسي لحماية معطياتكم الشخصية.",
      btn: "الدخول عبر حساب جوجل الآمن",
      secure: "تسجيل دخول مشفر ومحمي بواسطة Google",
      domainError: "عذراً، يجب إضافة هذا النطاق (Domain) إلى قائمة النطاقات المسموح بها في إعدادات Firebase Authentication."
    },
    tn: {
      welcome: "مرحباً بيك في احميني 🇹🇳",
      desc: "درعك الرقمي التونسي باش تحمي روحك وعايلتك أونلاين.",
      btn: "ادخل بحساب جوجل متاعك",
      secure: "دخول آمن ومحمي 100% عن طريق Google",
      domainError: "سامحنا، لازم تزيد الـ Domain هذا في إعدادات Firebase باش تنجم تدخل."
    },
    fr: {
      welcome: "Bienvenue sur Ahmini 🇹🇳",
      desc: "Votre bouclier numérique pour protéger vos données personnelles.",
      btn: "Se connecter avec Google",
      secure: "Connexion sécurisée via Google Authentication",
      domainError: "Erreur : Ce domaine n'est pas autorisé. Ajoutez '" + window.location.hostname + "' dans la console Firebase (Authentication > Settings > Authorized domains)."
    }
  }[lang];

  const handleGoogleLogin = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      onAuthSuccess({
        username: user.displayName || user.email?.split('@')[0] || 'User',
        email: user.email || ''
      });
    } catch (error: any) {
      console.error("Google Auth Error:", error);
      if (error.code === 'auth/unauthorized-domain') {
        setErrorMsg(t.domainError);
      } else {
        setErrorMsg(error.message || "Error during login. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const isRtl = lang === 'ar' || lang === 'tn';

  return (
    <div className={`max-w-xl mx-auto animate-up pt-12 ${isRtl ? 'text-right' : 'text-left'}`}>
      <div className="glass-panel p-10 md:p-16 rounded-[4rem] text-center">
        <div className="w-24 h-24 bg-slate-950 rounded-3xl mx-auto flex items-center justify-center text-5xl mb-10 shadow-2xl border border-white/5 rotate-3">🛡️</div>
        
        <h2 className="text-4xl font-black mb-4 text-white title-glow">{t.welcome}</h2>
        <p className="text-slate-400 font-bold text-lg mb-8 leading-relaxed">{t.desc}</p>

        {errorMsg && (
          <div className="mb-8 p-6 bg-red-900/30 border border-red-500/50 rounded-2xl text-red-100 font-bold text-sm animate-pulse">
            ⚠️ {errorMsg}
          </div>
        )}

        <button 
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full flex items-center justify-center gap-4 py-5 bg-white text-slate-900 rounded-[2rem] font-black text-xl hover:bg-slate-100 hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-indigo-500/20 disabled:opacity-50"
        >
          {loading ? (
            <div className="w-6 h-6 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <>
              <svg className="w-8 h-8" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24s.92 7.54 2.56 10.78l7.97-6.19z"/>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
              </svg>
              {t.btn}
            </>
          )}
        </button>

        <p className="mt-10 text-xs font-black text-slate-500 uppercase tracking-widest">{t.secure}</p>
      </div>
    </div>
  );
};

export default Auth;
