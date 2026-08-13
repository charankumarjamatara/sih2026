import { FC } from 'react';
import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import Logo from '../../components/common/Logo';
import AbstractMapGraphic from '../../components/auth/AbstractMapGraphic';
import AuthForm from '../../components/auth/AuthForm';
import { useLanguageStore, t } from '../../hooks/useLanguageStore';
import { useReducedMotion } from 'framer-motion';

const Login: FC = () => {
  const { lang, toggleLang } = useLanguageStore();
  const shouldReduceMotion = useReducedMotion();

  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-brand-surface font-sans overflow-hidden">
      
      {/* Left Panel - Brand Experience (Hidden on small mobile, visible on md+) */}
      <div className="hidden md:flex md:w-[45%] lg:w-[45%] bg-brand-primary relative flex-col justify-between p-12 overflow-hidden text-white">
        
        {/* Animated Map Graphic Background */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
          <AbstractMapGraphic />
        </div>

        {/* Top Brand Content */}
        <div className="relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Logo className="text-white scale-110 origin-left" />
          </motion.div>
        </div>

        {/* Bottom Brand Content */}
        <div className="relative z-10 w-full max-w-md pb-8">
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="space-y-4"
          >
            <h1 className="text-3xl lg:text-4xl font-bold leading-tight drop-shadow-sm">
              Better cities start with better connections.
            </h1>
            <p className="text-white/80 text-lg font-medium leading-relaxed max-w-sm">
              Report civic problems, track their resolution, and help build a safer, better-connected Tadepalligudem.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Right Panel - Login Interface */}
      <div className="flex-1 flex flex-col relative bg-brand-surface">
        
        {/* Mobile Header (Visible only on small screens) */}
        <div className="md:hidden flex items-center justify-between p-6 bg-brand-primary text-white">
          <Logo className="text-white scale-90 origin-left" />
          <button 
            onClick={toggleLang}
            className="flex items-center gap-2 text-xs font-semibold bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full transition-colors backdrop-blur-sm"
          >
            <Globe className="w-3.5 h-3.5" />
            {lang === 'EN' ? 'తెలుగు' : 'English'}
          </button>
        </div>

        {/* Desktop Language Switcher */}
        <div className="hidden md:flex absolute top-8 right-8 z-10">
          <button 
            onClick={toggleLang}
            className="flex items-center gap-2 text-sm font-semibold text-brand-text-secondary hover:text-brand-text bg-brand-background hover:bg-brand-text/5 px-4 py-2 rounded-full transition-colors border border-brand-text/10"
          >
            <Globe className="w-4 h-4" />
            <span className={lang === 'EN' ? 'font-bold text-brand-primary' : ''}>English</span>
            <span className="text-brand-text-secondary/30">|</span>
            <span className={lang === 'TE' ? 'font-bold text-brand-primary' : ''}>తెలుగు</span>
          </button>
        </div>

        {/* Login Form Container */}
        <div className="flex-1 flex flex-col justify-center px-6 py-12 sm:px-12 max-w-[480px] w-full mx-auto">
          <motion.div 
            className="w-full flex flex-col flex-1 justify-center"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeUp} className="mb-8">
              <h2 className="text-3xl font-bold text-brand-text mb-2 tracking-tight">
                {t(lang, 'Welcome to CivicSetu', 'CivicSetuకి స్వాగతం')}
              </h2>
              <p className="text-brand-text-secondary font-medium">
                {t(lang, 'Sign in to continue to your account.', 'మీ ఖాతాకు కొనసాగడానికి సైన్ ఇన్ చేయండి.')}
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="w-full">
              <AuthForm />
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8 text-center">
              <p className="text-sm font-medium text-brand-text-secondary">
                {t(lang, "Don't have an account?", "ఖాతా లేదా?")}{" "}
                <button className="text-brand-primary font-semibold hover:text-brand-primary/80 hover:underline transition-all">
                  {t(lang, 'Create an account', 'ఖాతాను సృష్టించండి')}
                </button>
              </p>
            </motion.div>

          </motion.div>
          
          {/* Footer Legal */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-auto pt-8 text-center text-xs text-brand-text-secondary/60 leading-relaxed max-w-sm mx-auto"
          >
            {t(lang, 'By continuing, you agree to CivicSetu\'s ', 'కొనసాగడం ద్వారా, మీరు CivicSetu యొక్క అంగీకరిస్తున్నారు ')}
            <button className="hover:text-brand-text underline transition-colors">{t(lang, 'Terms of Service', 'సేవా నిబంధనలు')}</button>
            {t(lang, ' and ', ' మరియు ')}
            <button className="hover:text-brand-text underline transition-colors">{t(lang, 'Privacy Policy', 'గోప్యతా విధానం')}</button>.
          </motion.div>
        </div>

      </div>
    </div>
  );
};

export default Login;
