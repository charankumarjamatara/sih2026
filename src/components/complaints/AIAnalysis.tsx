import { FC, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertTriangle, ShieldCheck, Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useLanguageStore, t } from '../../hooks/useLanguageStore';

interface AIAnalysisProps {
  imageSrc: string;
  onAnalysisComplete: (result: AIResult) => void;
}

export interface AIResult {
  detected: string;
  teDetected: string;
  severity: 'High' | 'Medium' | 'Low';
  confidence: number;
}

const AIAnalysis: FC<AIAnalysisProps> = ({ imageSrc, onAnalysisComplete }) => {
  const { lang } = useLanguageStore();
  const [stage, setStage] = useState(0);

  const stages = [
    { en: "Understanding image...", te: "చిత్రాన్ని అర్థం చేసుకుంటుంది..." },
    { en: "Detecting issue type...", te: "సమస్య రకాన్ని కనుగొంటుంది..." },
    { en: "Assessing severity...", te: "తీవ్రతను అంచనా వేస్తోంది..." },
    { en: "Analysis complete", te: "విశ్లేషణ పూర్తయింది" }
  ];

  useEffect(() => {
    let currentStage = 0;
    const interval = setInterval(() => {
      currentStage += 1;
      setStage(currentStage);
      if (currentStage === 3) {
        clearInterval(interval);
        setTimeout(() => {
          onAnalysisComplete({
            detected: 'Pothole',
            teDetected: 'గుంత',
            severity: 'High',
            confidence: 94
          });
        }, 1000);
      }
    }, 800);

    return () => clearInterval(interval);
  }, [onAnalysisComplete]);

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full max-w-sm rounded-2xl overflow-hidden mb-8 shadow-lg bg-black/5">
        <img src={imageSrc} alt="Analyzing" className="w-full h-48 object-cover opacity-50" />
        
        {/* Scanning Animation */}
        {stage < 3 && (
          <motion.div
            animate={{ top: ['0%', '100%', '0%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 right-0 h-1 bg-brand-primary shadow-[0_0_15px_rgba(11,61,145,0.8)] z-10"
          />
        )}
        
        {/* Overlay Grid */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4yKSIvPjwvc3ZnPg==')] z-0 pointer-events-none mix-blend-overlay" />
        
        {stage === 3 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-20"
          >
            <div className="bg-white rounded-full p-3 shadow-xl text-brand-success">
              <CheckCircle2 className="w-10 h-10" />
            </div>
          </motion.div>
        )}
      </div>

      <div className="w-full max-w-sm bg-white rounded-2xl p-6 shadow-sm border border-brand-text/5">
        <div className="flex items-center gap-3 mb-6">
          <ShieldCheck className="w-6 h-6 text-brand-primary" />
          <h3 className="font-semibold text-brand-text">
            {t(lang, 'AI Analysis', 'AI విశ్లేషణ')}
          </h3>
        </div>

        <div className="space-y-4">
          {stages.map((s, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center">
                {stage > i ? (
                  <CheckCircle2 className="w-5 h-5 text-brand-success" />
                ) : stage === i ? (
                  <Loader2 className="w-5 h-5 text-brand-primary animate-spin" />
                ) : (
                  <div className="w-2 h-2 rounded-full bg-brand-text/20" />
                )}
              </div>
              <span className={cn(
                "text-sm font-medium transition-colors duration-300",
                stage >= i ? "text-brand-text" : "text-brand-text-secondary opacity-50"
              )}>
                {lang === 'EN' ? s.en : s.te}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AIAnalysis;
