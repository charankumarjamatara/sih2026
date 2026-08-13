import { FC, useState } from 'react';
import { Eye, EyeOff, ShieldCheck, ChevronDown } from 'lucide-react';
import Button from '../ui/Button';
import { useLanguageStore, t } from '../../hooks/useLanguageStore';
import { useAuthStore } from '../../hooks/useAuthStore';
import { useNavigate } from 'react-router-dom';

import { auth } from '../../services/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';

interface Props {
  onSwitchToCitizen: () => void;
}

const OfficerLoginView: FC<Props> = ({ onSwitchToCitizen }) => {
  const { lang } = useLanguageStore();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<'email' | 'password' | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [error, setError] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    
    try {
      setError('');
      await signInWithEmailAndPassword(auth, email, password);
      // useAuthStore listener handles redirect in a real app, or we can force navigate
      navigate('/dashboard');
    } catch (err: any) {
      setError('Invalid officer credentials.');
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {error && (
        <div className="p-3 bg-brand-critical/10 border border-brand-critical/20 text-brand-critical text-sm rounded-xl">
          {error}
        </div>
      )}
      <div className="flex items-center gap-2 mb-2">
        <ShieldCheck className="w-5 h-5 text-brand-secondary" />
        <span className="text-sm font-semibold text-brand-secondary uppercase tracking-wider">
          {t(lang, 'Authorized municipal personnel', 'అధీకృత మునిసిపల్ సిబ్బంది')}
        </span>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div>
          <label className="block text-sm font-semibold text-brand-text mb-2">
            {t(lang, 'Official Email', 'అధికారిక ఇమెయిల్')}
          </label>
          <div className="relative">
            <input
              type="email"
              placeholder={t(lang, 'Enter official email', 'అధికారిక ఇమెయిల్ నమోదు చేయండి')}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField(null)}
              className="w-full px-4 py-3 bg-white rounded-xl border border-brand-text/20 text-brand-text font-medium outline-none transition-all"
              style={{
                borderColor: focusedField === 'email' ? '#087F8C' : '',
                boxShadow: focusedField === 'email' ? '0 0 0 3px rgba(8, 127, 140, 0.15)' : 'none'
              }}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-brand-text mb-2">
            {t(lang, 'Password', 'పాస్‌వర్డ్')}
          </label>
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
                borderColor: focusedField === 'password' ? '#087F8C' : '',
                boxShadow: focusedField === 'password' ? '0 0 0 3px rgba(8, 127, 140, 0.15)' : 'none'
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

        <Button type="submit" size="lg" className="w-full mt-2 bg-brand-secondary hover:bg-brand-secondary/90 shadow-sm" disabled={!email || !password}>
          {t(lang, 'Sign In', 'సైన్ ఇన్')}
        </Button>
      </form>

      <div className="mt-4 pt-6 border-t border-brand-text/10 flex justify-between items-center relative">
        <span className="text-sm text-brand-text-secondary">
          {t(lang, 'Signing in as:', 'దీనిలో సైన్ ఇన్ చేస్తున్నారు:')}
        </span>
        
        <div className="relative">
          <button 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-1 text-sm font-semibold text-brand-secondary hover:text-brand-secondary/80 transition-colors"
          >
            {t(lang, 'Municipal Officer', 'మునిసిపల్ అధికారి')}
            <ChevronDown className="w-4 h-4" />
          </button>
          
          {isDropdownOpen && (
            <div className="absolute right-0 bottom-full mb-2 w-48 bg-white rounded-xl shadow-lg border border-brand-text/10 py-1 z-10 overflow-hidden">
              <button 
                className="w-full text-left px-4 py-2 text-sm font-medium text-brand-text-secondary hover:bg-brand-background transition-colors"
                onClick={() => {
                  setIsDropdownOpen(false);
                  onSwitchToCitizen();
                }}
              >
                {t(lang, 'Citizen', 'పౌరుడు')}
              </button>
              <button 
                className="w-full text-left px-4 py-2 text-sm font-semibold text-brand-secondary bg-brand-secondary/5"
                onClick={() => setIsDropdownOpen(false)}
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

export default OfficerLoginView;
