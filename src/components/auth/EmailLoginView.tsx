import { FC, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import Button from '../ui/Button';
import { useLanguageStore, t } from '../../hooks/useLanguageStore';
import { useAuthStore } from '../../hooks/useAuthStore';
import { useNavigate } from 'react-router-dom';

import { auth } from '../../services/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';

interface Props {
  onSwitchToOTP: () => void;
  onForgotPassword: () => void;
}

const EmailLoginView: FC<Props> = ({ onSwitchToOTP, onForgotPassword }) => {
  const { lang } = useLanguageStore();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<'email' | 'password' | null>(null);
  const [error, setError] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    
    try {
      setError('');
      await signInWithEmailAndPassword(auth, email, password);
      // The onAuthStateChanged listener will pick this up
      navigate('/');
    } catch (err: any) {
      setError('Invalid email or password.');
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {error && (
        <div className="p-3 bg-brand-critical/10 border border-brand-critical/20 text-brand-critical text-sm rounded-xl">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div>
          <label className="block text-sm font-semibold text-brand-text mb-2">
            {t(lang, 'Email Address', 'ఇమెయిల్ చిరునామా')}
          </label>
          <div className="relative">
            <input
              type="email"
              placeholder={t(lang, 'Enter your email', 'మీ ఇమెయిల్ నమోదు చేయండి')}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField(null)}
              className="w-full px-4 py-3 bg-white rounded-xl border border-brand-text/20 text-brand-text font-medium outline-none transition-all"
              style={{
                borderColor: focusedField === 'email' ? '#14B8A6' : '',
                boxShadow: focusedField === 'email' ? '0 0 0 3px rgba(20, 184, 166, 0.15)' : 'none'
              }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between items-end mb-2">
            <label className="block text-sm font-semibold text-brand-text">
              {t(lang, 'Password', 'పాస్‌వర్డ్')}
            </label>
            <button 
              type="button" 
              onClick={onForgotPassword}
              className="text-xs font-semibold text-brand-secondary hover:text-brand-secondary/80 transition-colors"
            >
              {t(lang, 'Forgot password?', 'పాస్‌వర్డ్ మర్చిపోయారా?')}
            </button>
          </div>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder={t(lang, 'Enter your password', 'మీ పాస్‌వర్డ్ నమోదు చేయండి')}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setFocusedField('password')}
              onBlur={() => setFocusedField(null)}
              className="w-full pl-4 pr-12 py-3 bg-white rounded-xl border border-brand-text/20 text-brand-text font-medium outline-none transition-all"
              style={{
                borderColor: focusedField === 'password' ? '#14B8A6' : '',
                boxShadow: focusedField === 'password' ? '0 0 0 3px rgba(20, 184, 166, 0.15)' : 'none'
              }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-4 flex items-center text-brand-text-secondary hover:text-brand-text transition-colors"
              aria-label="Show / Hide password"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <Button type="submit" size="lg" className="w-full mt-2 shadow-sm" disabled={!email || !password}>
          {t(lang, 'Sign In', 'సైన్ ఇన్')}
        </Button>
      </form>

      <div className="mt-2 pt-6 border-t border-brand-text/10 text-center">
        <button 
          onClick={onSwitchToOTP}
          className="text-sm font-semibold text-brand-secondary hover:text-brand-secondary/80 transition-colors"
        >
          {t(lang, 'Use OTP instead', 'బదులుగా OTPని ఉపయోగించండి')}
        </button>
      </div>
    </div>
  );
};

export default EmailLoginView;
