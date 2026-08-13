import { FC, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Mail } from 'lucide-react';
import Button from '../ui/Button';
import { useLanguageStore, t } from '../../hooks/useLanguageStore';

interface Props {
  onContinueWithOTP: (mobile: string) => void;
  onContinueWithEmail: () => void;
  onSwitchToOfficer: () => void;
}

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
    <g transform="matrix(1, 0, 0, 1, 27.009001, -39.238998)">
      <path fill="#4285F4" d="M -3.264 51.509 C -3.264 50.719 -3.334 49.969 -3.454 49.239 L -14.754 49.239 L -14.754 53.749 L -8.284 53.749 C -8.574 55.229 -9.424 56.479 -10.684 57.329 L -10.684 60.329 L -6.824 60.329 C -4.564 58.239 -3.264 55.159 -3.264 51.509 Z"/>
      <path fill="#34A853" d="M -14.754 63.239 C -11.514 63.239 -8.804 62.159 -6.824 60.329 L -10.684 57.329 C -11.764 58.049 -13.134 58.489 -14.754 58.489 C -17.884 58.489 -20.534 56.379 -21.484 53.529 L -25.464 53.529 L -25.464 56.619 C -23.494 60.539 -19.444 63.239 -14.754 63.239 Z"/>
      <path fill="#FBBC05" d="M -21.484 53.529 C -21.734 52.809 -21.864 52.039 -21.864 51.239 C -21.864 50.439 -21.724 49.669 -21.484 48.949 L -21.484 45.859 L -25.464 45.859 C -26.284 47.479 -26.754 49.299 -26.754 51.239 C -26.754 53.179 -26.284 54.999 -25.464 56.619 L -21.484 53.529 Z"/>
      <path fill="#EA4335" d="M -14.754 43.989 C -12.984 43.989 -11.404 44.599 -10.154 45.789 L -6.734 42.369 C -8.804 40.429 -11.514 39.239 -14.754 39.239 C -19.444 39.239 -23.494 41.939 -25.464 45.859 L -21.484 48.949 C -20.534 46.099 -17.884 43.989 -14.754 43.989 Z"/>
    </g>
  </svg>
);

const PhoneLoginView: FC<Props> = ({ onContinueWithOTP, onContinueWithEmail, onSwitchToOfficer }) => {
  const { lang } = useLanguageStore();
  const [mobile, setMobile] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mobile.length === 10) {
      onContinueWithOTP(mobile);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="block text-sm font-semibold text-brand-text mb-2">
            {t(lang, 'Mobile Number', 'మొబైల్ నంబర్')}
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-brand-text font-semibold">
              +91
            </div>
            <div className="absolute inset-y-0 left-12 w-px bg-brand-text/10 my-3" />
            <input
              type="tel"
              placeholder={t(lang, 'Enter your mobile number', 'మీ మొబైల్ నంబర్‌ను నమోదు చేయండి')}
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              className="w-full pl-16 pr-4 py-3 bg-white rounded-xl border border-brand-text/20 text-brand-text font-medium outline-none transition-all"
              style={{
                borderColor: isFocused ? '#14B8A6' : '',
                boxShadow: isFocused ? '0 0 0 3px rgba(20, 184, 166, 0.15)' : 'none'
              }}
            />
            {mobile.length === 10 && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute inset-y-0 right-4 flex items-center">
                <div className="w-5 h-5 bg-brand-success rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </motion.div>
            )}
          </div>
          <p className="text-xs text-brand-text-secondary mt-2">
            {t(lang, "We'll send a secure verification code to your mobile number.", "మేము మీ మొబైల్ నంబర్‌కు సురక్షితమైన ధృవీకరణ కోడ్‌ను పంపుతాము.")}
          </p>
        </div>

        <Button type="submit" size="lg" className="w-full shadow-sm" disabled={mobile.length !== 10}>
          {t(lang, 'Continue with OTP', 'OTPతో కొనసాగండి')}
        </Button>
      </form>

      <div className="relative flex items-center py-2">
        <div className="flex-grow border-t border-brand-text/10"></div>
        <span className="flex-shrink-0 mx-4 text-xs font-medium text-brand-text-secondary uppercase tracking-wider">
          {t(lang, 'or', 'లేదా')}
        </span>
        <div className="flex-grow border-t border-brand-text/10"></div>
      </div>

      <div className="flex flex-col gap-3">
        <button className="flex items-center justify-center gap-3 w-full py-3 bg-white border border-brand-text/20 rounded-xl hover:bg-brand-background transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/50 group">
          <GoogleIcon />
          <span className="font-semibold text-brand-text group-hover:text-brand-primary transition-colors">
            {t(lang, 'Continue with Google', 'Google తో కొనసాగండి')}
          </span>
        </button>

        <button 
          onClick={onContinueWithEmail}
          className="text-sm font-medium text-brand-text-secondary hover:text-brand-text transition-colors py-2 flex items-center justify-center gap-2"
        >
          <Mail className="w-4 h-4" />
          {t(lang, 'or continue with email', 'లేదా ఇమెయిల్‌తో కొనసాగండి')}
        </button>
      </div>

      <div className="mt-4 pt-6 border-t border-brand-text/10 flex justify-between items-center relative">
        <span className="text-sm text-brand-text-secondary">
          {t(lang, 'Signing in as:', 'దీనిలో సైన్ ఇన్ చేస్తున్నారు:')}
        </span>
        
        <div className="relative">
          <button 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-1 text-sm font-semibold text-brand-primary hover:text-brand-primary/80 transition-colors"
          >
            {t(lang, 'Citizen', 'పౌరుడు')}
            <ChevronDown className="w-4 h-4" />
          </button>
          
          {isDropdownOpen && (
            <div className="absolute right-0 bottom-full mb-2 w-48 bg-white rounded-xl shadow-lg border border-brand-text/10 py-1 z-10 overflow-hidden">
              <button 
                className="w-full text-left px-4 py-2 text-sm font-semibold text-brand-primary bg-brand-primary/5"
                onClick={() => setIsDropdownOpen(false)}
              >
                {t(lang, 'Citizen', 'పౌరుడు')}
              </button>
              <button 
                className="w-full text-left px-4 py-2 text-sm font-medium text-brand-text-secondary hover:bg-brand-background transition-colors"
                onClick={() => {
                  setIsDropdownOpen(false);
                  onSwitchToOfficer();
                }}
              >
                {t(lang, 'Municipal Officer', 'మునిసిపల్ అధికారి')}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PhoneLoginView;
