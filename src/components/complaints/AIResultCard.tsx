import { FC } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Tag, Layers, CheckCircle2 } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useLanguageStore, t } from '../../hooks/useLanguageStore';
import { AIResult } from './AIAnalysis';

interface AIResultCardProps {
  result: AIResult;
}

const AIResultCard: FC<AIResultCardProps> = ({ result }) => {
  const { lang } = useLanguageStore();

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'High': return 'text-brand-critical bg-brand-critical/10 border-brand-critical/20';
      case 'Medium': return 'text-brand-warning bg-brand-warning/10 border-brand-warning/20';
      default: return 'text-brand-success bg-brand-success/10 border-brand-success/20';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-sm bg-white rounded-2xl p-6 shadow-md border border-brand-primary/20"
    >
      <div className="flex items-center gap-2 mb-6 text-brand-primary">
        <CheckCircle2 className="w-5 h-5" />
        <h3 className="font-semibold text-lg">
          {t(lang, 'AI Assessment', 'AI అంచనా')}
        </h3>
      </div>

      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2 text-brand-text-secondary">
            <Tag className="w-4 h-4" />
            <span className="text-sm font-medium">{t(lang, 'Issue Type', 'సమస్య రకం')}</span>
          </div>
          <span className="font-semibold text-brand-text">
            {lang === 'EN' ? result.detected : result.teDetected}
          </span>
        </div>

        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2 text-brand-text-secondary">
            <AlertCircle className="w-4 h-4" />
            <span className="text-sm font-medium">{t(lang, 'Severity', 'తీవ్రత')}</span>
          </div>
          <span className={cn(
            "font-semibold text-xs px-2.5 py-0.5 rounded-full border",
            getSeverityColor(result.severity)
          )}>
            {result.severity}
          </span>
        </div>

        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2 text-brand-text-secondary">
            <Layers className="w-4 h-4" />
            <span className="text-sm font-medium">{t(lang, 'Confidence', 'నమ్మకం')}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-16 h-1.5 bg-brand-text/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-brand-primary rounded-full" 
                style={{ width: `${result.confidence}%` }} 
              />
            </div>
            <span className="font-semibold text-brand-text text-sm">
              {result.confidence}%
            </span>
          </div>
        </div>
      </div>
      
      <div className="mt-6 p-3 rounded-xl bg-brand-primary/5 border border-brand-primary/10 text-xs text-brand-primary font-medium flex items-start gap-2">
        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
        <p>
          {t(
            lang, 
            'AI has analyzed the image to fast-track your request. Please confirm location next.', 
            'మీ అభ్యర్థనను వేగవంతం చేయడానికి AI చిత్రాన్ని విశ్లేషించింది. దయచేసి తదుపరి స్థానాన్ని నిర్ధారించండి.'
          )}
        </p>
      </div>
    </motion.div>
  );
};

export default AIResultCard;
